import { InjectionToken } from '@angular/core';
import { ItemValidavel, MarcacaoItem, RascunhoContrato, StatusItem } from './contratos.model';
import { impressaoDigital, rascunhoVazio } from './itens-validacao';

// Rascunhos da validação, guardados no armazenamento do próprio navegador
// (localStorage), um por contrato. Só guardam marcações, correções e
// comentários — nunca o conteúdo do arquivo de contratos.

export const PREFIXO_RASCUNHO = 'checagem-contratos:';
const VERSAO_CHAVE = 'v1';

export const RASCUNHO_STORAGE = new InjectionToken<Storage>('Armazenamento dos rascunhos da Checagem', {
  providedIn: 'root',
  factory: () => localStorage,
});

export function chaveRascunho(codigo: string): string {
  return `${PREFIXO_RASCUNHO}${VERSAO_CHAVE}:${codigo}`;
}

const STATUS_VALIDOS: readonly StatusItem[] = ['pendente', 'correto', 'incorreto', 'nao_consta_no_documento'];

function marcacaoValida(valor: unknown): valor is MarcacaoItem {
  if (typeof valor !== 'object' || valor === null) return false;
  const m = valor as Record<string, unknown>;
  return (
    STATUS_VALIDOS.includes(m['status'] as StatusItem) &&
    typeof m['impressao'] === 'string' &&
    (m['valorCorrigido'] === undefined || typeof m['valorCorrigido'] === 'string') &&
    (m['comentario'] === undefined || typeof m['comentario'] === 'string')
  );
}

export function lerRascunho(storage: Storage, codigo: string): RascunhoContrato {
  let dados: unknown;
  try {
    const texto = storage.getItem(chaveRascunho(codigo));
    if (!texto) return rascunhoVazio();
    dados = JSON.parse(texto);
  } catch {
    return rascunhoVazio();
  }
  if (typeof dados !== 'object' || dados === null) return rascunhoVazio();
  const bruto = dados as Record<string, unknown>;
  const itens: Record<string, MarcacaoItem> = {};
  if (typeof bruto['itens'] === 'object' && bruto['itens'] !== null) {
    for (const [chave, marcacao] of Object.entries(bruto['itens'] as Record<string, unknown>)) {
      if (marcacaoValida(marcacao)) itens[chave] = marcacao;
    }
  }
  const alertas = Array.isArray(bruto['alertasResolvidos'])
    ? (bruto['alertasResolvidos'] as unknown[]).filter((a): a is string => typeof a === 'string')
    : [];
  return {
    itens,
    alertasResolvidos: alertas,
    concluidoEm: typeof bruto['concluidoEm'] === 'string' ? bruto['concluidoEm'] : undefined,
    atualizadoEm: typeof bruto['atualizadoEm'] === 'string' ? bruto['atualizadoEm'] : undefined,
  };
}

export function gravarRascunho(storage: Storage, codigo: string, rascunho: RascunhoContrato): void {
  try {
    storage.setItem(chaveRascunho(codigo), JSON.stringify(rascunho));
  } catch {
    // Armazenamento cheio ou bloqueado: a validação continua em memória.
  }
}

/** Apaga todos os rascunhos da Checagem guardados neste aparelho. */
export function apagarRascunhos(storage: Storage): void {
  const chaves: string[] = [];
  for (let i = 0; i < storage.length; i++) {
    const chave = storage.key(i);
    if (chave?.startsWith(PREFIXO_RASCUNHO)) chaves.push(chave);
  }
  chaves.forEach((chave) => storage.removeItem(chave));
}

/**
 * Confere o rascunho salvo com os itens do arquivo aberto agora. Marcações de
 * itens que não existem mais, ou cujo valor extraído mudou desde a marcação,
 * são descartadas (o item volta a pendente). Se algo foi descartado, o
 * contrato deixa de estar concluído.
 */
export function reconciliarRascunho(
  rascunho: RascunhoContrato,
  itens: readonly ItemValidavel[],
  alertasGerais: readonly string[]
): { rascunho: RascunhoContrato; reabertos: number } {
  const porChave = new Map(itens.map((item) => [item.chave, item]));
  const novosItens: Record<string, MarcacaoItem> = {};
  let reabertos = 0;
  for (const [chave, marcacao] of Object.entries(rascunho.itens)) {
    const item = porChave.get(chave);
    if (item && impressaoDigital(item.valor) === marcacao.impressao) {
      novosItens[chave] = marcacao;
    } else {
      reabertos++;
    }
  }
  const impressoesAlertas = new Set(alertasGerais.map((alerta) => impressaoDigital(alerta)));
  return {
    rascunho: {
      ...rascunho,
      itens: novosItens,
      alertasResolvidos: rascunho.alertasResolvidos.filter((a) => impressoesAlertas.has(a)),
      concluidoEm: reabertos > 0 ? undefined : rascunho.concluidoEm,
    },
    reabertos,
  };
}
