// Tipos do arquivo de contratos (entrada, conforme `schema-contratos.json` do
// pacote da Chaves Imobiliária) e da validação exportada (saída, conforme
// `schema-validacao.json`).
//
// ATENÇÃO (LGPD): o arquivo real traz dados pessoais (CPF, RG, renda, contatos).
// Ele é aberto só no aparelho de quem valida e nunca entra no repositório nem no
// site publicado. Testes usam apenas `testing/contratos.exemplo.json` (fictício).

export type Confianca = 'alta' | 'media' | 'baixa' | null;
export type StatusPrazo = 'vigente' | 'prazo_encerrado' | 'indeterminado';
export type ArquivoTipo = 'pdf' | 'docx_nao_assinado' | 'imagem_ocr';

export interface CampoContrato {
  campo: string;
  rotulo: string;
  valor: string | number | null;
  status_extracao: 'preenchido' | 'nao_consta';
  fonte?: string;
  confianca?: Confianca;
  alertas?: string[];
}

export interface Locatario {
  nome: string;
  papel: 'locatario';
  estado_civil_contrato?: string | null;
  data_nascimento?: string | null;
  celular?: string | null;
  email?: string | null;
  renda_mensal?: string | null;
  renda_fonte?: string | null;
  fonte?: string | null;
  [outro: string]: unknown;
}

export interface Contrato {
  codigo: string;
  pasta: string;
  arquivo_contrato?: string;
  arquivo_tipo?: ArquivoTipo;
  status_prazo: StatusPrazo;
  campos: CampoContrato[];
  locatarios: Locatario[];
  alertas_gerais?: string[];
}

export interface ArquivoContratos {
  versao: string;
  gerado_em?: string;
  aviso?: string;
  contratos: Contrato[];
}

// ---- Validação (estado na tela e rascunho) ----

export type StatusItem = 'pendente' | 'correto' | 'incorreto' | 'nao_consta_no_documento';
export type EscopoItem = 'contrato' | 'locatario';
export type TipoCorrecao = 'data' | 'dinheiro' | 'cep' | 'dia' | 'inteiro' | 'texto';

/** Uma informação a ser conferida: um campo do contrato ou um dado de locatário. */
export interface ItemValidavel {
  /** Chave estável: `contrato:<campo>` ou `locatario:<índice>:<campo>`. */
  chave: string;
  escopo: EscopoItem;
  campo: string;
  rotulo: string;
  valor: string | number | null;
  /** O documento não trouxe valor (nulo ou `status_extracao = nao_consta`). */
  vazio: boolean;
  fonte: string | null;
  confianca: Confianca;
  alertas: string[];
  tipo: TipoCorrecao;
  locatarioIndice?: number;
  locatarioNome?: string;
}

/** Marcação feita pela pessoa para um item. */
export interface MarcacaoItem {
  status: StatusItem;
  valorCorrigido?: string;
  comentario?: string;
  /** Impressão digital (hash curto) do valor extraído quando o item foi marcado. */
  impressao: string;
}

/** Rascunho de um contrato, salvo no armazenamento do próprio navegador. */
export interface RascunhoContrato {
  itens: Record<string, MarcacaoItem>;
  /** Impressões digitais dos textos dos alertas gerais marcados como resolvidos. */
  alertasResolvidos: string[];
  concluidoEm?: string;
  atualizadoEm?: string;
}

export interface ResumoContrato {
  total: number;
  corretos: number;
  incorretos: number;
  naoConsta: number;
  pendentes: number;
  /** Itens já marcados (não pendentes). */
  marcados: number;
  concluido: boolean;
}

// ---- Saída (schema-validacao.json) ----

export interface ItemValidacaoExportado {
  escopo: EscopoItem;
  locatario_nome?: string;
  campo: string;
  status: StatusItem;
  valor_corrigido?: string;
  comentario?: string;
}

export interface ValidacaoExportada {
  codigo_contrato: string;
  validado_por: string;
  validado_em: string;
  conclusao: 'concluida' | 'parcial';
  itens: ItemValidacaoExportado[];
}
