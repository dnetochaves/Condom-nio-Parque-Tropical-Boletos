import {
  Confianca,
  Contrato,
  ItemValidavel,
  Locatario,
  MarcacaoItem,
  RascunhoContrato,
  ResumoContrato,
  StatusItem,
  TipoCorrecao,
} from './contratos.model';

/** Dados de locatário que podem ser conferidos, na ordem em que aparecem. */
export const CAMPOS_LOCATARIO: readonly { campo: string; rotulo: string }[] = [
  { campo: 'nome', rotulo: 'Nome' },
  { campo: 'estado_civil_contrato', rotulo: 'Estado civil no contrato' },
  { campo: 'data_nascimento', rotulo: 'Data de nascimento' },
  { campo: 'celular', rotulo: 'Celular' },
  { campo: 'email', rotulo: 'E-mail' },
  { campo: 'renda_mensal', rotulo: 'Renda mensal (R$)' },
];

const TIPOS_POR_CAMPO: Readonly<Record<string, TipoCorrecao>> = {
  inicio: 'data',
  fim: 'data',
  data_nascimento: 'data',
  aluguel: 'dinheiro',
  condominio: 'dinheiro',
  iptu: 'dinheiro',
  renda_mensal: 'dinheiro',
  cep: 'cep',
  vencimento: 'dia',
  duracao_meses: 'inteiro',
};

export function tipoCorrecao(campo: string): TipoCorrecao {
  return TIPOS_POR_CAMPO[campo] ?? 'texto';
}

function valorVazio(valor: unknown): boolean {
  return valor === null || valor === undefined || (typeof valor === 'string' && valor.trim() === '');
}

function confiancaValida(valor: unknown): Confianca {
  return valor === 'alta' || valor === 'media' || valor === 'baixa' ? valor : null;
}

function valorLocatario(locatario: Locatario, campo: string): string | number | null {
  const valor = locatario[campo];
  return typeof valor === 'string' || typeof valor === 'number' ? valor : null;
}

/** Monta a lista de itens a conferir de um contrato: campos e dados dos locatários. */
export function montarItens(contrato: Contrato): ItemValidavel[] {
  const itens: ItemValidavel[] = contrato.campos.map((campo) => ({
    chave: `contrato:${campo.campo}`,
    escopo: 'contrato',
    campo: campo.campo,
    rotulo: campo.rotulo,
    valor: campo.valor ?? null,
    vazio: campo.status_extracao === 'nao_consta' || valorVazio(campo.valor),
    fonte: campo.fonte ?? null,
    confianca: confiancaValida(campo.confianca),
    alertas: campo.alertas ?? [],
    tipo: tipoCorrecao(campo.campo),
  }));

  contrato.locatarios.forEach((locatario, indice) => {
    for (const { campo, rotulo } of CAMPOS_LOCATARIO) {
      if (!(campo in locatario)) continue;
      const valor = valorLocatario(locatario, campo);
      const fonte = campo === 'renda_mensal' ? (locatario.renda_fonte ?? locatario.fonte) : locatario.fonte;
      itens.push({
        chave: `locatario:${indice}:${campo}`,
        escopo: 'locatario',
        campo,
        rotulo,
        valor,
        vazio: valorVazio(valor),
        fonte: fonte ?? null,
        confianca: confiancaValida(locatario[`${campo}_confianca`]),
        alertas: [],
        tipo: tipoCorrecao(campo),
        locatarioIndice: indice,
        locatarioNome: locatario.nome,
      });
    }
  });

  return itens;
}

/** Valida o valor corrigido conforme o tipo do campo. Devolve a mensagem de erro ou `null`. */
export function validarCorrecao(tipo: TipoCorrecao, valor: string | undefined | null): string | null {
  const texto = (valor ?? '').trim();
  if (texto === '') return 'Informe o valor correto.';
  switch (tipo) {
    case 'data': {
      const partes = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(texto);
      const erro = 'Use o formato dd/mm/aaaa, com uma data que exista.';
      if (!partes) return erro;
      const [dia, mes, ano] = [Number(partes[1]), Number(partes[2]), Number(partes[3])];
      const data = new Date(ano, mes - 1, dia);
      const existe = data.getFullYear() === ano && data.getMonth() === mes - 1 && data.getDate() === dia;
      return existe ? null : erro;
    }
    case 'dinheiro':
      return /^\d{1,3}(\.\d{3})*,\d{2}$/.test(texto) ? null : 'Use o formato 0.000,00 (com duas casas decimais).';
    case 'cep':
      return /^\d{2}\.\d{3}-\d{3}$/.test(texto) ? null : 'Use o formato 00.000-000.';
    case 'dia': {
      const dia = Number(texto);
      return /^\d{1,2}$/.test(texto) && dia >= 1 && dia <= 31 ? null : 'Informe um dia de 1 a 31.';
    }
    case 'inteiro':
      return /^\d+$/.test(texto) && Number(texto) > 0 ? null : 'Informe um número inteiro maior que zero.';
    default:
      return null;
  }
}

/** Impressão digital curta (FNV-1a, 32 bits) de um valor — não permite recuperar o valor. */
export function impressaoDigital(valor: unknown): string {
  const texto = JSON.stringify(valor ?? null);
  let hash = 0x811c9dc5;
  for (let i = 0; i < texto.length; i++) {
    hash ^= texto.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, '0');
}

/**
 * Situação efetiva do item: um item "incorreto" sem valor corrigido válido ainda
 * conta como pendente.
 */
export function statusEfetivo(item: ItemValidavel, marcacao: MarcacaoItem | undefined): StatusItem {
  if (!marcacao) return 'pendente';
  if (marcacao.status === 'incorreto' && validarCorrecao(item.tipo, marcacao.valorCorrigido) !== null) {
    return 'pendente';
  }
  return marcacao.status;
}

export function rascunhoVazio(): RascunhoContrato {
  return { itens: {}, alertasResolvidos: [] };
}

export function resumirContrato(itens: readonly ItemValidavel[], rascunho: RascunhoContrato): ResumoContrato {
  const resumo: ResumoContrato = {
    total: itens.length,
    corretos: 0,
    incorretos: 0,
    naoConsta: 0,
    pendentes: 0,
    marcados: 0,
    concluido: false,
  };
  for (const item of itens) {
    const status = statusEfetivo(item, rascunho.itens[item.chave]);
    if (status === 'correto') resumo.corretos++;
    else if (status === 'incorreto') resumo.incorretos++;
    else if (status === 'nao_consta_no_documento') resumo.naoConsta++;
    else resumo.pendentes++;
  }
  resumo.marcados = resumo.total - resumo.pendentes;
  resumo.concluido = !!rascunho.concluidoEm && resumo.pendentes === 0;
  return resumo;
}

/** O item pode ser marcado pela ação em lote: confiança alta, sem alertas e com valor. */
export function elegivelParaLote(item: ItemValidavel): boolean {
  return item.confianca === 'alta' && item.alertas.length === 0 && !item.vazio;
}

/**
 * Marca como corretos os itens ainda pendentes (não marcados pela pessoa) que tenham
 * confiança alta e nenhum alerta. Devolve o novo mapa de marcações e quantos
 * itens foram marcados.
 */
export function marcarLote(
  itens: readonly ItemValidavel[],
  marcacoes: Readonly<Record<string, MarcacaoItem>>
): { itens: Record<string, MarcacaoItem>; marcados: number } {
  const novas: Record<string, MarcacaoItem> = { ...marcacoes };
  let marcados = 0;
  for (const item of itens) {
    const atual = novas[item.chave];
    // Só itens ainda pendentes (um item só com comentário continua pendente).
    if ((atual && atual.status !== 'pendente') || !elegivelParaLote(item)) continue;
    novas[item.chave] = { ...atual, status: 'correto', impressao: impressaoDigital(item.valor) };
    marcados++;
  }
  return { itens: novas, marcados };
}
