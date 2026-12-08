// Lista de contratos de locação da Chaves Imobiliária (transcrição do PDF
// "LISTA DE CONTRATOS - 08-12-2026"). Somente leitura.

export type PrazoContrato = 'vigente' | 'encerrado';

export interface LocatarioLista {
  nome: string;
  /** Estado civil como no contrato; `null` quando não consta. */
  estadoCivil: string | null;
}

export interface ContratoLista {
  pasta: string;
  imovel: string;
  inicio: string;
  fim: string;
  prazo: PrazoContrato;
  locatarios: LocatarioLista[];
  /** Vazio quando não há observação. */
  observacao: string;
}

export interface ListaContratos {
  empresa: string;
  titulo: string;
  situacaoEm: string;
  proprietario: string;
  comoLer: string;
  contratos: ContratoLista[];
}
