import { computed, inject, Injectable, signal } from '@angular/core';
import { interpretarArquivoContratos } from './arquivo-contratos';
import {
  ArquivoContratos,
  Contrato,
  ItemValidavel,
  MarcacaoItem,
  RascunhoContrato,
  ResumoContrato,
  StatusItem,
  ValidacaoExportada,
} from './contratos.model';
import { linhasCsv, LIMITE_COMENTARIO, montarCsv, montarValidacao } from './exportacao';
import { impressaoDigital, marcarLote, montarItens, rascunhoVazio, resumirContrato } from './itens-validacao';
import {
  apagarRascunhos,
  gravarRascunho,
  lerRascunho,
  RASCUNHO_STORAGE,
  reconciliarRascunho,
} from './rascunho-storage';

/**
 * Estado da validação de contratos. O conteúdo do arquivo fica só em memória
 * (nunca é gravado nem enviado); as marcações são salvas automaticamente como
 * rascunho no armazenamento do navegador.
 */
@Injectable({ providedIn: 'root' })
export class ContratosValidacaoService {
  private readonly storage = inject(RASCUNHO_STORAGE);

  private readonly arquivoAtual = signal<ArquivoContratos | null>(null);
  private readonly rascunhos = signal<Readonly<Record<string, RascunhoContrato>>>({});
  private readonly itensPorCodigo = new Map<string, ItemValidavel[]>();

  /** Contratos cujo rascunho tinha marcações descartadas porque o valor extraído mudou. */
  readonly contratosReabertos = signal<ReadonlySet<string>>(new Set());

  readonly arquivo = this.arquivoAtual.asReadonly();
  readonly carregado = computed(() => this.arquivoAtual() !== null);
  readonly contratos = computed<readonly Contrato[]>(() => this.arquivoAtual()?.contratos ?? []);

  /** Lê o texto de um `contratos.json`. Devolve a mensagem de erro, ou `null` se deu certo. */
  abrirArquivo(texto: string): string | null {
    const resultado = interpretarArquivoContratos(texto);
    if (!resultado.ok) return resultado.erro;

    this.itensPorCodigo.clear();
    const rascunhos: Record<string, RascunhoContrato> = {};
    const reabertos = new Set<string>();
    for (const contrato of resultado.arquivo.contratos) {
      const itens = montarItens(contrato);
      this.itensPorCodigo.set(contrato.codigo, itens);
      const salvo = lerRascunho(this.storage, contrato.codigo);
      const conferido = reconciliarRascunho(salvo, itens, contrato.alertas_gerais ?? []);
      rascunhos[contrato.codigo] = conferido.rascunho;
      if (conferido.reabertos > 0) {
        reabertos.add(contrato.codigo);
        gravarRascunho(this.storage, contrato.codigo, conferido.rascunho);
      }
    }
    this.rascunhos.set(rascunhos);
    this.contratosReabertos.set(reabertos);
    this.arquivoAtual.set(resultado.arquivo);
    return null;
  }

  /** Esquece o arquivo aberto (os rascunhos continuam salvos no aparelho). */
  fecharArquivo(): void {
    this.arquivoAtual.set(null);
    this.rascunhos.set({});
    this.itensPorCodigo.clear();
    this.contratosReabertos.set(new Set());
  }

  contrato(codigo: string): Contrato | undefined {
    return this.contratos().find((c) => c.codigo === codigo);
  }

  itens(codigo: string): readonly ItemValidavel[] {
    return this.itensPorCodigo.get(codigo) ?? [];
  }

  rascunho(codigo: string): RascunhoContrato {
    return this.rascunhos()[codigo] ?? rascunhoVazio();
  }

  resumo(codigo: string): ResumoContrato {
    return resumirContrato(this.itens(codigo), this.rascunho(codigo));
  }

  concluido(codigo: string): boolean {
    return this.resumo(codigo).concluido;
  }

  marcar(codigo: string, chave: string, status: StatusItem): void {
    const item = this.item(codigo, chave);
    if (!item) return;
    this.alterarItem(codigo, item, (atual) => ({
      ...atual,
      status,
      valorCorrigido: status === 'incorreto' ? atual?.valorCorrigido : undefined,
    }));
  }

  corrigir(codigo: string, chave: string, valor: string): void {
    const item = this.item(codigo, chave);
    if (!item) return;
    // Em item sem valor extraído, preencher o valor equivale a marcá-lo como incorreto.
    this.alterarItem(codigo, item, (atual) => ({
      ...atual,
      status: item.vazio && valor.trim() !== '' ? 'incorreto' : (atual?.status ?? 'incorreto'),
      valorCorrigido: valor,
    }));
  }

  comentar(codigo: string, chave: string, comentario: string): void {
    const item = this.item(codigo, chave);
    if (!item) return;
    this.alterarItem(codigo, item, (atual) => ({
      status: atual?.status ?? 'pendente',
      valorCorrigido: atual?.valorCorrigido,
      comentario: comentario.slice(0, LIMITE_COMENTARIO),
    }));
  }

  alertaResolvido(codigo: string, alerta: string): boolean {
    return this.rascunho(codigo).alertasResolvidos.includes(impressaoDigital(alerta));
  }

  alternarAlertaResolvido(codigo: string, alerta: string): void {
    const impressao = impressaoDigital(alerta);
    const rascunho = this.rascunho(codigo);
    const resolvidos = rascunho.alertasResolvidos.includes(impressao)
      ? rascunho.alertasResolvidos.filter((a) => a !== impressao)
      : [...rascunho.alertasResolvidos, impressao];
    this.atualizarRascunho(codigo, { ...rascunho, alertasResolvidos: resolvidos });
  }

  /** Marca como corretos os itens de confiança alta sem alertas ainda não marcados. */
  marcarLote(codigo: string): number {
    const rascunho = this.rascunho(codigo);
    const resultado = marcarLote(this.itens(codigo), rascunho.itens);
    if (resultado.marcados > 0) {
      this.atualizarRascunho(codigo, { ...rascunho, itens: resultado.itens, concluidoEm: undefined });
    }
    return resultado.marcados;
  }

  /** Conclui a validação do contrato. Só funciona sem pendências. */
  concluir(codigo: string, agora = new Date()): boolean {
    if (this.resumo(codigo).pendentes > 0) return false;
    this.atualizarRascunho(codigo, { ...this.rascunho(codigo), concluidoEm: agora.toISOString() });
    return true;
  }

  /** Grava o rascunho agora (o salvamento também é automático a cada mudança). */
  salvar(codigo: string): void {
    gravarRascunho(this.storage, codigo, this.rascunho(codigo));
  }

  /** Apaga todos os rascunhos salvos neste aparelho. */
  apagarDadosDoAparelho(): void {
    apagarRascunhos(this.storage);
    const vazios: Record<string, RascunhoContrato> = {};
    for (const contrato of this.contratos()) vazios[contrato.codigo] = rascunhoVazio();
    this.rascunhos.set(vazios);
    this.contratosReabertos.set(new Set());
  }

  validacao(codigo: string, agora = new Date()): ValidacaoExportada | null {
    const contrato = this.contrato(codigo);
    if (!contrato) return null;
    return montarValidacao(contrato, this.itens(codigo), this.rascunho(codigo), agora);
  }

  todasValidacoes(agora = new Date()): ValidacaoExportada[] {
    return this.contratos().map((contrato) =>
      montarValidacao(contrato, this.itens(contrato.codigo), this.rascunho(contrato.codigo), agora)
    );
  }

  csv(codigo?: string): string {
    const contratos = codigo ? this.contratos().filter((c) => c.codigo === codigo) : this.contratos();
    const linhas = contratos.flatMap((contrato) =>
      linhasCsv(contrato, this.itens(contrato.codigo), this.rascunho(contrato.codigo))
    );
    return montarCsv(linhas);
  }

  private item(codigo: string, chave: string): ItemValidavel | undefined {
    return this.itens(codigo).find((item) => item.chave === chave);
  }

  private alterarItem(
    codigo: string,
    item: ItemValidavel,
    alterar: (atual: MarcacaoItem | undefined) => Omit<MarcacaoItem, 'impressao'>
  ): void {
    const rascunho = this.rascunho(codigo);
    const nova = { ...alterar(rascunho.itens[item.chave]), impressao: impressaoDigital(item.valor) };
    // Qualquer alteração depois de concluído volta o contrato para "em andamento".
    this.atualizarRascunho(codigo, {
      ...rascunho,
      itens: { ...rascunho.itens, [item.chave]: limparMarcacao(nova) },
      concluidoEm: undefined,
    });
  }

  private atualizarRascunho(codigo: string, rascunho: RascunhoContrato): void {
    const atualizado = { ...rascunho, atualizadoEm: new Date().toISOString() };
    this.rascunhos.update((todos) => ({ ...todos, [codigo]: atualizado }));
    gravarRascunho(this.storage, codigo, atualizado);
  }
}

function limparMarcacao(marcacao: MarcacaoItem): MarcacaoItem {
  const limpa: MarcacaoItem = { status: marcacao.status, impressao: marcacao.impressao };
  if (marcacao.valorCorrigido !== undefined) limpa.valorCorrigido = marcacao.valorCorrigido;
  if (marcacao.comentario) limpa.comentario = marcacao.comentario;
  return limpa;
}
