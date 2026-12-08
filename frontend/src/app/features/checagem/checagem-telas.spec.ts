import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { ChecagemPage } from './checagem-page';
import { ContratoDetalhePage } from './contrato-detalhe/contrato-detalhe-page';
import { ContratoResumoPage } from './contrato-resumo/contrato-resumo-page';
import { contratoCarregadoGuard } from './contrato-carregado.guard';
import { ContratosValidacaoService } from './contratos-validacao.service';
import { DownloadService } from './download.service';
import { chaveRascunho, RASCUNHO_STORAGE } from './rascunho-storage';
import { ArmazenamentoMemoria, arquivoExemplo, textoExemplo } from './testing/exemplo.testing';

interface Download {
  nome: string;
  conteudo: string;
  tipo: string;
}

function configurar(storage = new ArmazenamentoMemoria()) {
  const downloads: Download[] = [];
  TestBed.configureTestingModule({
    providers: [
      provideHttpClient(),
      provideHttpClientTesting(),
      provideRouter([
        { path: 'checagem', component: ChecagemPage },
        { path: 'checagem/:codigo', component: ContratoDetalhePage, canActivate: [contratoCarregadoGuard] },
        { path: 'checagem/:codigo/resumo', component: ContratoResumoPage, canActivate: [contratoCarregadoGuard] },
      ]),
      { provide: RASCUNHO_STORAGE, useValue: storage },
      {
        provide: DownloadService,
        useValue: { baixar: (nome: string, conteudo: string, tipo: string) => downloads.push({ nome, conteudo, tipo }) },
      },
    ],
  });
  return { storage, downloads, validacao: TestBed.inject(ContratosValidacaoService) };
}

function texto(el: Element | null | undefined): string {
  return (el?.textContent ?? '').replace(/\s+/g, ' ').trim();
}

function botao(raiz: HTMLElement, rotulo: string): HTMLButtonElement {
  const encontrado = Array.from(raiz.querySelectorAll<HTMLButtonElement>('button')).find((b) =>
    texto(b).includes(rotulo)
  );
  if (!encontrado) throw new Error(`botão "${rotulo}" não encontrado`);
  return encontrado;
}

function itemPorRotulo(raiz: HTMLElement, rotulo: string): HTMLElement {
  const item = Array.from(raiz.querySelectorAll<HTMLElement>('app-item-validacao')).find(
    (el) => texto(el.querySelector('.item__rotulo')) === rotulo
  );
  if (!item) throw new Error(`item "${rotulo}" não encontrado`);
  return item;
}

async function escolherArquivo(raiz: HTMLElement, conteudo: string): Promise<void> {
  const campo = raiz.querySelector<HTMLInputElement>('input[type=file]')!;
  const arquivo = new File([conteudo], 'contratos.json', { type: 'application/json' });
  Object.defineProperty(campo, 'files', { value: [arquivo], configurable: true });
  campo.dispatchEvent(new Event('change'));
  await new Promise((resolve) => setTimeout(resolve, 0));
}

describe('Checagem — abrir arquivo e lista', () => {
  it('pede o arquivo, recusa arquivo inválido e mostra a lista com um válido, sem usar a rede', async () => {
    configurar();
    const harness = await RouterTestingHarness.create('/checagem');
    const raiz = harness.routeNativeElement!;

    expect(texto(raiz)).toContain('Abrir arquivo de contratos');
    expect(texto(raiz)).toContain('nada é enviado para a internet');

    await escolherArquivo(raiz, '{ isto não é json');
    harness.detectChanges();
    expect(texto(raiz.querySelector('[role=alert]'))).toContain('não é um arquivo de contratos válido');
    expect(texto(raiz)).not.toContain('isto não é json');

    await escolherArquivo(raiz, textoExemplo());
    harness.detectChanges();
    const cartoes = Array.from(raiz.querySelectorAll('.contrato'));
    expect(cartoes.map((c) => texto(c.querySelector('.contrato__codigo')))).toEqual(['EX0001', 'EX0002']);
    expect(texto(cartoes[0])).toContain('Maria Exemplo da Silva e João Exemplo da Silva');
    expect(texto(cartoes[0])).toContain('01/03/2026 a 01/09/2028');
    expect(texto(cartoes[0])).toContain('Vigente');
    expect(texto(cartoes[0])).toContain('1 alerta');
    expect(texto(cartoes[0])).toContain('0/20');
    expect(texto(cartoes[1])).toContain('Prazo encerrado');
    expect(texto(cartoes[1])).toContain('3 alertas');
    expect(cartoes[1].getAttribute('href')).toBe('/checagem/EX0002');

    TestBed.inject(HttpTestingController).verify();
  });

  it('filtra pela busca e pelo andamento', async () => {
    const { validacao } = configurar();
    validacao.abrirArquivo(textoExemplo());
    const harness = await RouterTestingHarness.create('/checagem');
    const raiz = harness.routeNativeElement!;

    const busca = raiz.querySelector<HTMLInputElement>('.filtros__busca input')!;
    busca.value = 'paulo';
    busca.dispatchEvent(new Event('input'));
    harness.detectChanges();
    expect(Array.from(raiz.querySelectorAll('.contrato__codigo')).map(texto)).toEqual(['EX0002']);

    busca.value = '';
    busca.dispatchEvent(new Event('input'));
    botao(raiz, 'Concluídos').click();
    harness.detectChanges();
    expect(raiz.querySelectorAll('.contrato').length).toBe(0);
    expect(texto(raiz)).toContain('Nenhum contrato encontrado');
  });

  it('apaga os rascunhos do aparelho só depois de confirmar', async () => {
    const { validacao, storage } = configurar();
    validacao.abrirArquivo(textoExemplo());
    validacao.marcar('EX0001', 'contrato:fim', 'correto');
    expect(storage.getItem(chaveRascunho('EX0001'))).not.toBeNull();

    const harness = await RouterTestingHarness.create('/checagem');
    const raiz = harness.routeNativeElement!;
    botao(raiz, 'Apagar dados deste aparelho').click();
    harness.detectChanges();
    expect(storage.getItem(chaveRascunho('EX0001'))).not.toBeNull();

    botao(raiz, 'Cancelar').click();
    harness.detectChanges();
    botao(raiz, 'Apagar dados deste aparelho').click();
    harness.detectChanges();
    botao(raiz, 'Apagar').click();
    harness.detectChanges();

    expect(storage.getItem(chaveRascunho('EX0001'))).toBeNull();
    expect(validacao.resumo('EX0001').marcados).toBe(0);
    expect(texto(raiz)).toContain('foram apagados');
  });
});

describe('Checagem — detalhe do contrato', () => {
  async function abrirDetalhe(codigo: string, storage?: ArmazenamentoMemoria) {
    const contexto = configurar(storage);
    contexto.validacao.abrirArquivo(textoExemplo());
    const harness = await RouterTestingHarness.create(`/checagem/${codigo}`);
    return { ...contexto, harness, raiz: harness.routeNativeElement! };
  }

  it('mostra cabeçalho, avisos fixos e destaca campos com alerta ou confiança baixa', async () => {
    const { raiz } = await abrirDetalhe('EX0002');

    expect(texto(raiz.querySelector('.cabecalho'))).toContain('Contrato EX0002');
    expect(texto(raiz)).toContain('Word não assinado');
    expect(texto(raiz)).toContain('Arquivo: contrato.docx');
    expect(texto(raiz)).toContain('Versão não assinada; confira com o PDF assinado.');
    expect(texto(raiz)).toContain('Prazo encerrado: confirmar se houve prorrogação ou rescisão.');

    const aluguel = itemPorRotulo(raiz, 'Valor do aluguel (R$)');
    expect(aluguel.querySelector('.item--destacado')).not.toBeNull();
    expect(texto(aluguel)).toContain('Confiança baixa');
    expect(texto(aluguel)).toContain('Valor lido por OCR.');
    const corretor = itemPorRotulo(raiz, 'Corretor responsável');
    expect(corretor.querySelector('.item--destacado')).not.toBeNull();
    expect(texto(corretor)).toContain('Inferido pelo timbre.');
    expect(itemPorRotulo(raiz, 'Data de fim').querySelector('.item--destacado')).toBeNull();
  });

  it('mostra o aviso de contrato lido por imagem', async () => {
    const arquivo = arquivoExemplo();
    arquivo.contratos[0].arquivo_tipo = 'imagem_ocr';
    const { validacao } = configurar();
    validacao.abrirArquivo(JSON.stringify(arquivo));
    const harness = await RouterTestingHarness.create('/checagem/EX0001');
    expect(texto(harness.routeNativeElement)).toContain('Lido por imagem, conferir com atenção.');
  });

  it('marca campos, exige correção válida e só conclui sem pendências', async () => {
    const { raiz, harness, validacao } = await abrirDetalhe('EX0002');
    const concluir = () => botao(raiz, 'Concluir validação');
    expect(concluir().disabled).toBe(true);
    expect(texto(raiz.querySelector('.progresso'))).toContain('0/15');

    botao(itemPorRotulo(raiz, 'Data de fim'), 'Correto').click();
    harness.detectChanges();
    expect(texto(raiz.querySelector('.progresso'))).toContain('1/15');
    expect(itemPorRotulo(raiz, 'Data de fim').querySelector('.item--correto')).not.toBeNull();

    const aluguel = () => itemPorRotulo(raiz, 'Valor do aluguel (R$)');
    botao(aluguel(), 'Incorreto').click();
    harness.detectChanges();
    const campo = aluguel().querySelector<HTMLInputElement>('input')!;
    campo.value = '5200';
    campo.dispatchEvent(new Event('input'));
    harness.detectChanges();
    expect(texto(aluguel().querySelector('[role=alert]'))).toContain('0.000,00');
    expect(texto(raiz.querySelector('.progresso'))).toContain('1/15');

    campo.value = '5.200,00';
    campo.dispatchEvent(new Event('input'));
    harness.detectChanges();
    expect(aluguel().querySelector('[role=alert]')).toBeNull();
    expect(aluguel().querySelector('.item--incorreto')).not.toBeNull();
    expect(texto(raiz.querySelector('.progresso'))).toContain('2/15');

    // Lote: confiança alta sem alertas (não marca o corretor, de confiança média com alerta).
    botao(raiz, 'Marcar todos os campos de confiança alta como corretos').click();
    harness.detectChanges();
    expect(validacao.rascunho('EX0002').itens['contrato:corretor']).toBeUndefined();
    expect(concluir().disabled).toBe(true);

    for (const item of validacao.itens('EX0002')) {
      if (validacao.resumo('EX0002').pendentes === 0) break;
      if (!validacao.rascunho('EX0002').itens[item.chave]) validacao.marcar('EX0002', item.chave, 'correto');
    }
    harness.detectChanges();
    expect(concluir().disabled).toBe(false);

    concluir().click();
    await harness.fixture.whenStable();
    expect(TestBed.inject(Router).url).toBe('/checagem/EX0002/resumo');
    expect(validacao.concluido('EX0002')).toBe(true);
  });

  it('mascara CPF e RG da qualificação até tocar em "mostrar"', async () => {
    const { raiz, harness } = await abrirDetalhe('EX0001');
    expect(texto(raiz)).not.toContain('000.000.000-00');

    raiz.querySelector<HTMLElement>('.qualificacao mat-expansion-panel-header')!.click();
    harness.detectChanges();
    await harness.fixture.whenStable();
    const qualificacao = () => itemPorRotulo(raiz, 'Qualificação dos locatários (texto do contrato)');
    expect(texto(qualificacao())).toContain('CPF ***.***.***-00');
    expect(texto(qualificacao())).toContain('RG *****00');
    expect(texto(qualificacao())).not.toContain('000.000.000-00');

    botao(qualificacao(), 'mostrar CPF/RG').click();
    harness.detectChanges();
    expect(texto(qualificacao())).toContain('CPF 000.000.000-00');
    botao(qualificacao(), 'ocultar CPF/RG').click();
    harness.detectChanges();
    expect(texto(qualificacao())).not.toContain('000.000.000-00');
  });

  it('mostra um cartão por locatário, sem exigir cônjuge', async () => {
    const { raiz } = await abrirDetalhe('EX0002');
    const cartoes = raiz.querySelectorAll('.locatario');
    expect(cartoes.length).toBe(1);
    expect(texto(cartoes[0].querySelector('mat-card-title'))).toBe('Paulo Teste Souza');
    expect(cartoes[0].querySelectorAll('app-item-validacao').length).toBe(2);
  });

  it('marca alertas gerais como resolvidos', async () => {
    const { raiz, harness, validacao } = await abrirDetalhe('EX0002');
    const alerta = 'Prazo do contrato encerrado em 10/11/2023 - verificar renovação/aditivo.';
    raiz.querySelector<HTMLInputElement>('.alertas__item input[type=checkbox]')!.click();
    harness.detectChanges();
    expect(validacao.alertaResolvido('EX0002', alerta)).toBe(true);
    expect(raiz.querySelector('.alertas__item--resolvido')).not.toBeNull();
  });

  it('usa um grupo de opções acessível por teclado, indicando a opção escolhida', async () => {
    const { raiz, harness, validacao } = await abrirDetalhe('EX0001');
    const item = itemPorRotulo(raiz, 'Data de início');
    const grupo = item.querySelector('mat-button-toggle-group')!;
    expect(grupo.getAttribute('role')).toBe('radiogroup');
    expect(grupo.getAttribute('aria-label')).toBe('Situação de Data de início');
    const botoes = Array.from(item.querySelectorAll<HTMLButtonElement>('mat-button-toggle button'));
    expect(botoes.map(texto)).toEqual(['check Correto', 'close Incorreto', 'remove Não consta']);
    expect(botoes.map((b) => b.getAttribute('role'))).toEqual(['radio', 'radio', 'radio']);
    // Tab entra no grupo por um único botão; as setas escolhem a opção.
    expect(botoes.filter((b) => b.tabIndex === 0).length).toBe(1);

    botoes[0].dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', keyCode: 39, bubbles: true }));
    harness.detectChanges();
    expect(validacao.rascunho('EX0001').itens['contrato:inicio']?.status).toBe('incorreto');
    expect(botoes[1].getAttribute('aria-checked')).toBe('true');

    botoes[2].click();
    harness.detectChanges();
    expect(botoes[2].getAttribute('aria-checked')).toBe('true');
    expect(botoes[1].getAttribute('aria-checked')).toBe('false');
  });

  it('salva o rascunho no aparelho e retoma ao abrir o arquivo de novo', async () => {
    const storage = new ArmazenamentoMemoria();
    const { raiz, harness, validacao } = await abrirDetalhe('EX0001', storage);
    botao(itemPorRotulo(raiz, 'CEP'), 'Não consta').click();
    harness.detectChanges();
    validacao.comentar('EX0001', 'contrato:cep', 'Sem CEP no contrato');
    botao(raiz, 'Salvar rascunho').click();

    const salvo = storage.getItem(chaveRascunho('EX0001'))!;
    expect(salvo).toContain('nao_consta_no_documento');
    expect(salvo).not.toContain('41.741-170'); // guarda só a impressão digital do valor extraído

    validacao.fecharArquivo();
    validacao.abrirArquivo(textoExemplo());
    expect(validacao.rascunho('EX0001').itens['contrato:cep']).toMatchObject({
      status: 'nao_consta_no_documento',
      comentario: 'Sem CEP no contrato',
    });
  });
});

describe('Checagem — resumo e exportação', () => {
  it('mostra as contagens e baixa JSON e planilha sem usar a rede', async () => {
    const { validacao, downloads } = configurar();
    validacao.abrirArquivo(textoExemplo());
    validacao.marcar('EX0001', 'contrato:aluguel', 'incorreto');
    validacao.corrigir('EX0001', 'contrato:aluguel', '5.200,00');
    validacao.marcar('EX0001', 'contrato:fim', 'correto');

    const harness = await RouterTestingHarness.create('/checagem/EX0001/resumo');
    const raiz = harness.routeNativeElement!;
    expect(texto(raiz.querySelector('.contagem--correto'))).toBe('1 corretos');
    expect(texto(raiz.querySelector('.contagem--incorreto'))).toBe('1 incorretos');
    expect(texto(raiz.querySelector('.contagem--pendente'))).toBe('18 pendentes');
    expect(texto(raiz)).toContain('validação parcial');

    botao(raiz, 'Baixar validação (JSON)').click();
    botao(raiz, 'Baixar planilha de correções (CSV)').click();

    expect(downloads.map((d) => d.nome)).toEqual(['validacao-EX0001.json', 'correcoes-EX0001.csv']);
    const json = JSON.parse(downloads[0].conteudo);
    expect(json).toMatchObject({ codigo_contrato: 'EX0001', validado_por: 'nao_registrado', conclusao: 'parcial' });
    expect(json.itens.find((i: { campo: string }) => i.campo === 'aluguel')).toMatchObject({
      status: 'incorreto',
      valor_corrigido: '5.200,00',
    });
    expect(downloads[1].conteudo).toContain('EX0001;contrato;;aluguel;Valor do aluguel (R$);5.000,00;5.200,00;Incorreto;');

    TestBed.inject(HttpTestingController).verify();
  });

  it('exporta todos os contratos de uma vez pela lista', async () => {
    const { validacao, downloads } = configurar();
    validacao.abrirArquivo(textoExemplo());
    const harness = await RouterTestingHarness.create('/checagem');
    const raiz = harness.routeNativeElement!;

    botao(raiz, 'Validações (JSON)').click();
    botao(raiz, 'Planilha de correções (CSV)').click();

    expect(downloads.map((d) => d.nome)).toEqual(['validacoes.json', 'correcoes.csv']);
    const lista = JSON.parse(downloads[0].conteudo);
    expect(Array.isArray(lista)).toBe(true);
    expect(lista.map((v: { codigo_contrato: string }) => v.codigo_contrato)).toEqual(['EX0001', 'EX0002']);
  });
});
