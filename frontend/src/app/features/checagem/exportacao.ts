import {
  Contrato,
  ItemValidacaoExportado,
  ItemValidavel,
  RascunhoContrato,
  StatusItem,
  ValidacaoExportada,
} from './contratos.model';
import { resumirContrato, statusEfetivo } from './itens-validacao';

/** Quem validou ainda não é registrado nesta versão (decisão do usuário). */
export const VALIDADO_POR_NAO_REGISTRADO = 'nao_registrado';
export const LIMITE_COMENTARIO = 500;

const ROTULOS_STATUS: Readonly<Record<StatusItem, string>> = {
  pendente: 'Pendente',
  correto: 'Correto',
  incorreto: 'Incorreto',
  nao_consta_no_documento: 'Não consta no documento',
};

export function rotuloStatus(status: StatusItem): string {
  return ROTULOS_STATUS[status];
}

function doisDigitos(n: number): string {
  return String(n).padStart(2, '0');
}

/** Data e hora ISO 8601 com o fuso local, ex.: `2026-12-08T10:30:00-03:00`. */
export function dataHoraComFuso(data: Date): string {
  const deslocamento = -data.getTimezoneOffset();
  const sinal = deslocamento >= 0 ? '+' : '-';
  const abs = Math.abs(deslocamento);
  return (
    `${data.getFullYear()}-${doisDigitos(data.getMonth() + 1)}-${doisDigitos(data.getDate())}` +
    `T${doisDigitos(data.getHours())}:${doisDigitos(data.getMinutes())}:${doisDigitos(data.getSeconds())}` +
    `${sinal}${doisDigitos(Math.floor(abs / 60))}:${doisDigitos(abs % 60)}`
  );
}

/** Monta a validação de um contrato no formato do `schema-validacao.json`. */
export function montarValidacao(
  contrato: Contrato,
  itens: readonly ItemValidavel[],
  rascunho: RascunhoContrato,
  agora: Date
): ValidacaoExportada {
  const resumo = resumirContrato(itens, rascunho);
  const quando = resumo.concluido && rascunho.concluidoEm ? new Date(rascunho.concluidoEm) : agora;
  return {
    codigo_contrato: contrato.codigo,
    validado_por: VALIDADO_POR_NAO_REGISTRADO,
    validado_em: dataHoraComFuso(quando),
    conclusao: resumo.pendentes === 0 ? 'concluida' : 'parcial',
    itens: itens.map((item) => {
      const marcacao = rascunho.itens[item.chave];
      const status = statusEfetivo(item, marcacao);
      const saida: ItemValidacaoExportado = { escopo: item.escopo, campo: item.campo, status };
      if (item.escopo === 'locatario') saida.locatario_nome = item.locatarioNome ?? '';
      if (status === 'incorreto') saida.valor_corrigido = (marcacao?.valorCorrigido ?? '').trim();
      const comentario = marcacao?.comentario?.trim();
      if (comentario) saida.comentario = comentario.slice(0, LIMITE_COMENTARIO);
      return saida;
    }),
  };
}

export const CABECALHO_CSV = [
  'codigo_contrato',
  'escopo',
  'locatario',
  'campo',
  'descricao',
  'valor_extraido',
  'valor_corrigido',
  'situacao',
  'comentario',
];

function celulaCsv(valor: string): string {
  const texto = valor.replace(/\r?\n/g, ' ');
  return /[;"\n]/.test(texto) || texto !== texto.trim() ? `"${texto.replace(/"/g, '""')}"` : texto;
}

/**
 * Linhas da planilha de correções de um contrato: itens incorretos, que não
 * constam no documento ou com comentário.
 */
export function linhasCsv(
  contrato: Contrato,
  itens: readonly ItemValidavel[],
  rascunho: RascunhoContrato
): string[][] {
  const linhas: string[][] = [];
  for (const item of itens) {
    const marcacao = rascunho.itens[item.chave];
    const status = statusEfetivo(item, marcacao);
    const comentario = marcacao?.comentario?.trim() ?? '';
    if (status !== 'incorreto' && status !== 'nao_consta_no_documento' && !comentario) continue;
    linhas.push([
      contrato.codigo,
      item.escopo,
      item.locatarioNome ?? '',
      item.campo,
      item.rotulo,
      item.valor === null ? '' : String(item.valor),
      status === 'incorreto' ? (marcacao?.valorCorrigido ?? '').trim() : '',
      rotuloStatus(status),
      comentario.slice(0, LIMITE_COMENTARIO),
    ]);
  }
  return linhas;
}

/** CSV com `;` (Excel em português) e BOM UTF-8 para os acentos. */
export function montarCsv(linhas: readonly string[][]): string {
  const todas = [CABECALHO_CSV, ...linhas];
  return '﻿' + todas.map((linha) => linha.map(celulaCsv).join(';')).join('\r\n') + '\r\n';
}
