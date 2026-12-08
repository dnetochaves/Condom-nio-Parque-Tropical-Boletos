import { ERRO_ESTRUTURA, ERRO_NAO_E_JSON, ERRO_VAZIO, interpretarArquivoContratos } from './arquivo-contratos';
import { Contrato, MarcacaoItem, RascunhoContrato } from './contratos.model';
import { CABECALHO_CSV, dataHoraComFuso, linhasCsv, montarCsv, montarValidacao } from './exportacao';
import {
  impressaoDigital,
  marcarLote,
  montarItens,
  rascunhoVazio,
  resumirContrato,
  statusEfetivo,
  validarCorrecao,
} from './itens-validacao';
import {
  contarAlertas,
  FILTROS_PADRAO,
  filtrarContratos,
  nomesLocatarios,
  ordenarContratos,
} from './lista-contratos';
import { mascararDocumentos } from './mascara-documentos';
import {
  apagarRascunhos,
  chaveRascunho,
  gravarRascunho,
  lerRascunho,
  reconciliarRascunho,
} from './rascunho-storage';
import { ArmazenamentoMemoria, arquivoExemplo, contratoExemplo, textoExemplo } from './testing/exemplo.testing';

describe('leitura do arquivo de contratos', () => {
  it('aceita o arquivo de exemplo', () => {
    const resultado = interpretarArquivoContratos(textoExemplo());
    expect(resultado.ok).toBe(true);
    if (resultado.ok) expect(resultado.arquivo.contratos.map((c) => c.codigo)).toEqual(['EX0001', 'EX0002']);
  });

  it('recusa texto que não é JSON, com mensagem fixa', () => {
    expect(interpretarArquivoContratos('não é json {')).toEqual({ ok: false, erro: ERRO_NAO_E_JSON });
  });

  it('recusa JSON sem a lista de contratos ou com contratos quebrados, sem repetir o conteúdo', () => {
    const semCodigo = arquivoExemplo();
    (semCodigo.contratos[0] as Partial<Contrato>).codigo = undefined;
    const semCampos = arquivoExemplo();
    (semCampos.contratos[1] as Partial<Contrato>).campos = undefined;
    const semLocatarios = arquivoExemplo();
    (semLocatarios.contratos[0] as Partial<Contrato>).locatarios = undefined;
    const duplicado = arquivoExemplo();
    duplicado.contratos[1].codigo = 'EX0001';

    for (const dados of [{ boletos: [] }, [1, 2], semCodigo, semCampos, semLocatarios, duplicado]) {
      const resultado = interpretarArquivoContratos(JSON.stringify(dados));
      expect(resultado).toEqual({ ok: false, erro: ERRO_ESTRUTURA });
    }
    expect(interpretarArquivoContratos('{"versao":"1","contratos":[]}')).toEqual({ ok: false, erro: ERRO_VAZIO });
  });
});

describe('itens a validar e progresso', () => {
  it('monta os 13 campos e os dados existentes de cada locatário', () => {
    const itens = montarItens(contratoExemplo('EX0001'));
    expect(itens.filter((i) => i.escopo === 'contrato').length).toBe(13);
    const maria = itens.filter((i) => i.locatarioIndice === 0).map((i) => i.campo);
    const joao = itens.filter((i) => i.locatarioIndice === 1).map((i) => i.campo);
    expect(maria).toEqual(['nome', 'estado_civil_contrato', 'data_nascimento', 'celular', 'email']);
    expect(joao).toEqual(['nome', 'estado_civil_contrato']);
    expect(itens.length).toBe(20);
    expect(itens.find((i) => i.chave === 'locatario:1:nome')?.locatarioNome).toBe('João Exemplo da Silva');
  });

  it('aceita um só locatário com estado civil nulo, mostrando-o como vazio', () => {
    const contrato = contratoExemplo('EX0002');
    contrato.locatarios[0].estado_civil_contrato = null;
    const itens = montarItens(contrato);
    expect(itens.filter((i) => i.escopo === 'locatario').length).toBe(2);
    expect(itens.find((i) => i.chave === 'locatario:0:estado_civil_contrato')?.vazio).toBe(true);
  });

  it('trata campo "nao_consta" como vazio e usa a confiança informada', () => {
    const contrato = contratoExemplo('EX0001');
    contrato.campos[4] = { ...contrato.campos[4], valor: null, status_extracao: 'nao_consta', confianca: null };
    const itens = montarItens(contrato);
    expect(itens[4]).toMatchObject({ campo: 'cep', vazio: true, confianca: null, tipo: 'cep' });
    expect(itens[11]).toMatchObject({ campo: 'corretor', confianca: 'media', alertas: ['Inferido pelo timbre.'] });
  });

  it('calcula o progresso e só conclui sem pendências', () => {
    const itens = montarItens(contratoExemplo('EX0002'));
    const rascunho: RascunhoContrato = rascunhoVazio();
    expect(resumirContrato(itens, rascunho)).toMatchObject({ total: 15, pendentes: 15, marcados: 0 });

    rascunho.itens['contrato:fim'] = { status: 'correto', impressao: 'x' };
    rascunho.itens['contrato:aluguel'] = { status: 'incorreto', valorCorrigido: '', impressao: 'x' };
    rascunho.itens['contrato:cep'] = { status: 'nao_consta_no_documento', impressao: 'x' };
    const resumo = resumirContrato(itens, rascunho);
    expect(resumo).toMatchObject({ corretos: 1, incorretos: 0, naoConsta: 1, pendentes: 13, marcados: 2 });
    expect(resumo.concluido).toBe(false);
  });

  it('item incorreto só deixa de ser pendente com correção válida', () => {
    const aluguel = montarItens(contratoExemplo('EX0002')).find((i) => i.campo === 'aluguel')!;
    expect(statusEfetivo(aluguel, { status: 'incorreto', valorCorrigido: '5200', impressao: '' })).toBe('pendente');
    expect(statusEfetivo(aluguel, { status: 'incorreto', valorCorrigido: '5.200,00', impressao: '' })).toBe(
      'incorreto'
    );
  });
});

describe('validação da correção por tipo', () => {
  it.each([
    ['data', '01/03/2026'],
    ['data', '29/02/2028'],
    ['dinheiro', '5.200,00'],
    ['dinheiro', '200,00'],
    ['dinheiro', '15.000,50'],
    ['cep', '41.741-170'],
    ['dia', '1'],
    ['dia', '31'],
    ['inteiro', '30'],
    ['texto', 'IPCA'],
  ] as const)('aceita %s "%s"', (tipo, valor) => {
    expect(validarCorrecao(tipo, valor)).toBeNull();
  });

  it.each([
    ['data', '31/02/2027'],
    ['data', '1/3/2026'],
    ['data', '2026-03-01'],
    ['dinheiro', '5200'],
    ['dinheiro', '5.200,0'],
    ['dinheiro', '5200.00'],
    ['cep', '41741-170'],
    ['cep', '41.741170'],
    ['dia', '0'],
    ['dia', '32'],
    ['dia', 'dez'],
    ['inteiro', '0'],
    ['inteiro', '2,5'],
    ['texto', '   '],
  ] as const)('recusa %s "%s"', (tipo, valor) => {
    expect(validarCorrecao(tipo, valor)).not.toBeNull();
  });
});

describe('lista de contratos', () => {
  function semAlertas(contrato: Contrato): Contrato {
    contrato.campos.forEach((campo) => {
      campo.alertas = [];
      if (campo.confianca === 'baixa') campo.confianca = 'alta';
    });
    contrato.alertas_gerais = [];
    return contrato;
  }

  it('conta alertas dos campos e gerais e junta nomes com " e "', () => {
    expect(contarAlertas(contratoExemplo('EX0001'))).toBe(1);
    expect(contarAlertas(contratoExemplo('EX0002'))).toBe(3);
    expect(nomesLocatarios(contratoExemplo('EX0001'))).toBe('Maria Exemplo da Silva e João Exemplo da Silva');
  });

  it('ordena com alertas primeiro e sem alertas nem confiança baixa no fim', () => {
    const limpo = { ...semAlertas(contratoExemplo('EX0001')), codigo: 'LIMPO' };
    const baixa = semAlertas(contratoExemplo('EX0002'));
    baixa.codigo = 'BAIXA';
    baixa.campos[5].confianca = 'baixa';
    const comAlerta = contratoExemplo('EX0002');
    expect(ordenarContratos([limpo, baixa, comAlerta]).map((c) => c.codigo)).toEqual(['EX0002', 'BAIXA', 'LIMPO']);
  });

  it('filtra por situação, alertas, andamento e busca por código ou nome', () => {
    const contratos = [semAlertas(contratoExemplo('EX0001')), contratoExemplo('EX0002')];
    const concluido = (codigo: string) => codigo === 'EX0001';
    const codigos = (filtros: Partial<typeof FILTROS_PADRAO>) =>
      filtrarContratos(contratos, { ...FILTROS_PADRAO, ...filtros }, concluido).map((c) => c.codigo);

    expect(codigos({})).toEqual(['EX0001', 'EX0002']);
    expect(codigos({ situacao: 'prazo_encerrado' })).toEqual(['EX0002']);
    expect(codigos({ comAlertas: true })).toEqual(['EX0002']);
    expect(codigos({ andamento: 'pendentes' })).toEqual(['EX0002']);
    expect(codigos({ andamento: 'concluidos' })).toEqual(['EX0001']);
    expect(codigos({ busca: 'joao' })).toEqual(['EX0001']);
    expect(codigos({ busca: 'ex0002' })).toEqual(['EX0002']);
    expect(codigos({ andamento: 'pendentes', busca: 'maria' })).toEqual([]);
  });
});

describe('marcação em lote', () => {
  it('marca só pendentes de confiança alta e sem alertas', () => {
    const contrato = contratoExemplo('EX0002');
    contrato.campos[2].confianca = 'media'; // duracao_meses
    contrato.campos[3].confianca = null; // unidade
    const itens = montarItens(contrato);
    const marcacoes: Record<string, MarcacaoItem> = {
      'contrato:inicio': { status: 'incorreto', valorCorrigido: '02/05/2021', impressao: 'x' },
      'contrato:fim': { status: 'pendente', comentario: 'conferir', impressao: 'x' },
    };
    const resultado = marcarLote(itens, marcacoes);

    expect(resultado.itens['contrato:inicio'].status).toBe('incorreto'); // já marcado pela pessoa
    expect(resultado.itens['contrato:fim']).toMatchObject({ status: 'correto', comentario: 'conferir' });
    expect(resultado.itens['contrato:duracao_meses']).toBeUndefined(); // média
    expect(resultado.itens['contrato:unidade']).toBeUndefined(); // sem confiança
    expect(resultado.itens['contrato:aluguel']).toBeUndefined(); // baixa + alerta
    expect(resultado.itens['contrato:corretor']).toBeUndefined(); // média + alerta
    expect(resultado.itens['locatario:0:nome']).toBeUndefined(); // sem confiança
    // inicio (já marcado), duracao, unidade, aluguel e corretor ficam de fora: 13 - 5 = 8
    expect(resultado.marcados).toBe(8);
  });
});

describe('máscara de CPF e RG', () => {
  it('mascara os números da qualificação do exemplo', () => {
    const texto = contratoExemplo('EX0001').campos.find((c) => c.campo === 'qualificacao')!.valor as string;
    const mascarado = mascararDocumentos(texto);
    expect(mascarado).toContain('CPF ***.***.***-00');
    expect(mascarado).toContain('RG *****00 SSP/BA');
    expect(mascarado).not.toContain('000.000.000-00');
    expect(mascarado).not.toContain('0000000');
  });

  it.each([
    ['CPF/MF sob o nº 123.456.789-49, residente', 'CPF/MF sob o nº ***.***.***-49, residente'],
    ['inscrito no CPF 123456789 49. Residente', 'inscrito no CPF ********* 49. Residente'],
    ['portador do RG nº 12.345.678-90 SSP/BA', 'portador do RG nº **.***.***-90 SSP/BA'],
    ['Cédula de Identidade RG: Nº 1234567 SSP/BA', 'Cédula de Identidade RG: Nº *****67 SSP/BA'],
    ['identidade nº 12345678/SSP-BA', 'identidade nº ******78/SSP-BA'],
    ['documento 111.222.333-44 sem rótulo', 'documento ***.***.***-44 sem rótulo'],
  ])('mascara "%s"', (entrada, esperado) => {
    expect(mascararDocumentos(entrada)).toBe(esperado);
  });

  it('não altera textos sem documentos', () => {
    expect(mascararDocumentos('Corretora Exemplo - CRECI 000000')).toBe('Corretora Exemplo - CRECI 000000');
    expect(mascararDocumentos('Caução R$ 15000,00')).toBe('Caução R$ 15000,00');
  });
});

describe('rascunho no aparelho', () => {
  it('salva, lê de volta e apaga só as chaves da Checagem', () => {
    const storage = new ArmazenamentoMemoria();
    storage.setItem('acesso-token', 'outra-coisa');
    const rascunho: RascunhoContrato = {
      itens: { 'contrato:fim': { status: 'correto', impressao: 'abc', comentario: 'ok' } },
      alertasResolvidos: ['123'],
      concluidoEm: '2026-12-08T13:00:00.000Z',
    };
    gravarRascunho(storage, 'EX0001', rascunho);
    expect(storage.getItem(chaveRascunho('EX0001'))).not.toBeNull();
    expect(lerRascunho(storage, 'EX0001')).toEqual({ ...rascunho, atualizadoEm: undefined });

    apagarRascunhos(storage);
    expect(lerRascunho(storage, 'EX0001')).toEqual(rascunhoVazio());
    expect(storage.getItem('acesso-token')).toBe('outra-coisa');
  });

  it('ignora rascunho corrompido', () => {
    const storage = new ArmazenamentoMemoria();
    storage.setItem(chaveRascunho('EX0001'), '{quebrado');
    expect(lerRascunho(storage, 'EX0001')).toEqual(rascunhoVazio());
  });

  it('volta para pendente o item cujo valor extraído mudou', () => {
    const contrato = contratoExemplo('EX0002');
    const itens = montarItens(contrato);
    const alerta = contrato.alertas_gerais![0];
    const rascunho: RascunhoContrato = {
      itens: {
        'contrato:fim': { status: 'correto', impressao: impressaoDigital('10/11/2023') },
        'contrato:aluguel': { status: 'correto', impressao: impressaoDigital('3.999,00') },
        'contrato:inexistente': { status: 'correto', impressao: 'x' },
      },
      alertasResolvidos: [impressaoDigital(alerta), impressaoDigital('alerta que sumiu')],
      concluidoEm: '2026-12-08T13:00:00.000Z',
    };
    const { rascunho: novo, reabertos } = reconciliarRascunho(rascunho, itens, contrato.alertas_gerais!);
    expect(reabertos).toBe(2);
    expect(Object.keys(novo.itens)).toEqual(['contrato:fim']);
    expect(novo.alertasResolvidos).toEqual([impressaoDigital(alerta)]);
    expect(novo.concluidoEm).toBeUndefined();
  });
});

describe('exportação', () => {
  const agora = new Date('2026-12-08T13:30:00Z');

  /** Confere as regras do schema-validacao.json do pacote da Chaves. */
  function conferirSchemaValidacao(validacao: unknown): void {
    const v = validacao as Record<string, unknown>;
    expect(Object.keys(v).sort()).toEqual(['codigo_contrato', 'conclusao', 'itens', 'validado_em', 'validado_por']);
    expect(typeof v['codigo_contrato']).toBe('string');
    expect(typeof v['validado_por']).toBe('string');
    expect(v['validado_em']).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}[+-]\d{2}:\d{2}$/);
    expect(['concluida', 'parcial']).toContain(v['conclusao']);
    expect(Array.isArray(v['itens'])).toBe(true);
    for (const item of v['itens'] as Record<string, unknown>[]) {
      for (const chave of Object.keys(item)) {
        expect(['escopo', 'locatario_nome', 'campo', 'status', 'valor_corrigido', 'comentario']).toContain(chave);
      }
      expect(['contrato', 'locatario', 'proprietario']).toContain(item['escopo']);
      expect(typeof item['campo']).toBe('string');
      expect(['correto', 'incorreto', 'nao_consta_no_documento', 'pendente']).toContain(item['status']);
      if (item['escopo'] === 'locatario') expect(typeof item['locatario_nome']).toBe('string');
      if (item['status'] === 'incorreto') expect(typeof item['valor_corrigido']).toBe('string');
      if ('comentario' in item) expect((item['comentario'] as string).length).toBeLessThanOrEqual(500);
    }
  }

  function rascunhoCompleto(contrato: Contrato): RascunhoContrato {
    const itens = montarItens(contrato);
    const rascunho = rascunhoVazio();
    for (const item of itens) rascunho.itens[item.chave] = { status: 'correto', impressao: impressaoDigital(item.valor) };
    rascunho.itens['contrato:aluguel'] = {
      status: 'incorreto',
      valorCorrigido: '5.200,00',
      comentario: 'Valor atualizado; "reajuste"',
      impressao: '',
    };
    rascunho.itens['locatario:0:email'] = { status: 'nao_consta_no_documento', impressao: '' };
    rascunho.concluidoEm = '2026-12-08T12:00:00.000Z';
    return rascunho;
  }

  it('gera JSON válido contra o schema-validacao para contrato concluído', () => {
    const contrato = contratoExemplo('EX0001');
    const validacao = montarValidacao(contrato, montarItens(contrato), rascunhoCompleto(contrato), agora);
    conferirSchemaValidacao(JSON.parse(JSON.stringify(validacao)));
    expect(validacao).toMatchObject({ codigo_contrato: 'EX0001', validado_por: 'nao_registrado', conclusao: 'concluida' });
    expect(validacao.itens.find((i) => i.campo === 'aluguel')).toEqual({
      escopo: 'contrato',
      campo: 'aluguel',
      status: 'incorreto',
      valor_corrigido: '5.200,00',
      comentario: 'Valor atualizado; "reajuste"',
    });
    expect(validacao.itens.find((i) => i.campo === 'email')).toEqual({
      escopo: 'locatario',
      locatario_nome: 'Maria Exemplo da Silva',
      campo: 'email',
      status: 'nao_consta_no_documento',
    });
    expect(validacao.itens.length).toBe(20);
  });

  it('marca como parcial e exporta pendentes quando falta validar', () => {
    const contrato = contratoExemplo('EX0002');
    const rascunho = rascunhoVazio();
    rascunho.itens['contrato:fim'] = { status: 'correto', impressao: '' };
    rascunho.itens['contrato:aluguel'] = { status: 'incorreto', valorCorrigido: 'errado', impressao: '' };
    const validacao = montarValidacao(contrato, montarItens(contrato), rascunho, agora);
    conferirSchemaValidacao(validacao);
    expect(validacao.conclusao).toBe('parcial');
    expect(validacao.itens.find((i) => i.campo === 'aluguel')).toEqual({
      escopo: 'contrato',
      campo: 'aluguel',
      status: 'pendente',
    });
    expect(validacao.itens.filter((i) => i.status === 'pendente').length).toBe(14);
  });

  it('formata data e hora com fuso', () => {
    expect(dataHoraComFuso(agora)).toMatch(/^2026-12-08T\d{2}:30:00[+-]\d{2}:\d{2}$/);
  });

  it('gera CSV com ; BOM, aspas escapadas e só as linhas de correção', () => {
    const contrato = contratoExemplo('EX0001');
    const csv = montarCsv(linhasCsv(contrato, montarItens(contrato), rascunhoCompleto(contrato)));
    expect(csv.startsWith('﻿')).toBe(true);
    const linhas = csv.slice(1).trimEnd().split('\r\n');
    expect(linhas[0]).toBe(CABECALHO_CSV.join(';'));
    expect(linhas.length).toBe(3);
    expect(linhas[1]).toBe(
      'EX0001;contrato;;aluguel;Valor do aluguel (R$);5.000,00;5.200,00;Incorreto;"Valor atualizado; ""reajuste"""'
    );
    expect(linhas[2]).toBe(
      'EX0001;locatario;Maria Exemplo da Silva;email;E-mail;maria@exemplo.com;;Não consta no documento;'
    );
  });
});
