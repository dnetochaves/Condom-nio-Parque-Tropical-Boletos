import { Contrato, StatusPrazo } from './contratos.model';

export const ROTULOS_STATUS_PRAZO: Readonly<Record<StatusPrazo, string>> = {
  vigente: 'Vigente',
  prazo_encerrado: 'Prazo encerrado',
  indeterminado: 'Indeterminado',
};

export function nomesLocatarios(contrato: Contrato): string {
  return contrato.locatarios.map((l) => l.nome).join(' e ');
}

/** Alertas dos campos somados aos alertas gerais. */
export function contarAlertas(contrato: Contrato): number {
  const dosCampos = contrato.campos.reduce((total, campo) => total + (campo.alertas?.length ?? 0), 0);
  return dosCampos + (contrato.alertas_gerais?.length ?? 0);
}

export function temConfiancaBaixa(contrato: Contrato): boolean {
  return contrato.campos.some((campo) => campo.confianca === 'baixa');
}

/** Valor do campo do contrato como texto (vazio quando não há valor). */
export function valorCampo(contrato: Contrato, campo: string): string {
  const valor = contrato.campos.find((c) => c.campo === campo)?.valor;
  return valor === null || valor === undefined ? '' : String(valor);
}

function prioridade(contrato: Contrato): number {
  if (contarAlertas(contrato) > 0) return 0;
  if (temConfiancaBaixa(contrato)) return 1;
  return 2;
}

/**
 * Ordem padrão: contratos com alertas primeiro; por último os que não têm
 * alertas nem campos de confiança baixa. Mantém a ordem do arquivo dentro de
 * cada grupo.
 */
export function ordenarContratos(contratos: readonly Contrato[]): Contrato[] {
  return contratos
    .map((contrato, indice) => ({ contrato, indice, prioridade: prioridade(contrato) }))
    .sort((a, b) => a.prioridade - b.prioridade || a.indice - b.indice)
    .map(({ contrato }) => contrato);
}

export type FiltroAndamento = 'todos' | 'pendentes' | 'concluidos';

export interface FiltrosLista {
  situacao: StatusPrazo | 'todas';
  andamento: FiltroAndamento;
  comAlertas: boolean;
  busca: string;
}

export const FILTROS_PADRAO: FiltrosLista = { situacao: 'todas', andamento: 'todos', comAlertas: false, busca: '' };

export function normalizarTexto(texto: string): string {
  return texto.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
}

export function filtrarContratos(
  contratos: readonly Contrato[],
  filtros: FiltrosLista,
  concluido: (codigo: string) => boolean
): Contrato[] {
  const busca = normalizarTexto(filtros.busca);
  return contratos.filter((contrato) => {
    if (filtros.situacao !== 'todas' && contrato.status_prazo !== filtros.situacao) return false;
    if (filtros.comAlertas && contarAlertas(contrato) === 0) return false;
    if (filtros.andamento === 'pendentes' && concluido(contrato.codigo)) return false;
    if (filtros.andamento === 'concluidos' && !concluido(contrato.codigo)) return false;
    if (busca) {
      const alvos = [contrato.codigo, ...contrato.locatarios.map((l) => l.nome)].map(normalizarTexto);
      if (!alvos.some((alvo) => alvo.includes(busca))) return false;
    }
    return true;
  });
}
