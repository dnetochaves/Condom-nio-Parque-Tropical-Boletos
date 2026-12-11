import { TestBed } from '@angular/core/testing';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Observable, of, throwError } from 'rxjs';
import lista from '../../../../public/data/lista-contratos.json';
import { ContratosPage } from './contratos-page';
import { ListaContratos } from './lista-contratos.model';
import { ListaContratosService } from './lista-contratos.service';
import { PublicacaoContratosService } from './publicacao-contratos.service';

interface PublicacaoFalsa {
  estado: () => Observable<boolean>;
  definir: (publica: boolean) => Observable<boolean>;
}

const publicacaoDesligada = (): PublicacaoFalsa => ({
  estado: () => of(false),
  definir: (publica) => of(publica),
});

async function criarPagina(
  carregar: () => Observable<ListaContratos>,
  publicacao: PublicacaoFalsa = publicacaoDesligada()
) {
  await TestBed.configureTestingModule({
    imports: [ContratosPage],
    providers: [
      { provide: ListaContratosService, useValue: { carregar } },
      { provide: PublicacaoContratosService, useValue: publicacao },
    ],
  }).compileComponents();
  const fixture = TestBed.createComponent(ContratosPage);
  fixture.detectChanges();
  await fixture.whenStable();
  fixture.detectChanges();
  return fixture.nativeElement as HTMLElement;
}

const texto = (el: Element | null) => (el?.textContent ?? '').replace(/\s+/g, ' ').trim();

function definirNoNavigator(nome: 'share' | 'clipboard', valor: unknown) {
  Object.defineProperty(navigator, nome, { value: valor, configurable: true, writable: true });
}

describe('ContratosPage', () => {
  const shareOriginal = Object.getOwnPropertyDescriptor(navigator, 'share');
  const clipboardOriginal = Object.getOwnPropertyDescriptor(navigator, 'clipboard');

  afterEach(() => {
    for (const [nome, original] of [
      ['share', shareOriginal],
      ['clipboard', clipboardOriginal],
    ] as const) {
      if (original) Object.defineProperty(navigator, nome, original);
      else delete (navigator as unknown as Record<string, unknown>)[nome];
    }
  });

  describe('com a lista carregada', () => {
    let pagina: HTMLElement;

    beforeEach(async () => {
      pagina = await criarPagina(() => of(lista as ListaContratos));
    });

    it('mostra o cabeçalho do documento e o resumo com as contagens', () => {
      expect(texto(pagina.querySelector('.documento__empresa'))).toBe('Chaves Imobiliária');
      expect(texto(pagina.querySelector('.documento__titulo'))).toBe(
        'Contratos de locação - Condomínio Parque Tropical'
      );
      expect(texto(pagina.querySelector('.documento__resumo'))).toBe(
        'Situação em 08/12/2026 | 24 contratos: 11 com prazo vigente e 13 com prazo encerrado | ' +
          'Proprietário: Dmeval Angélico Chaves'
      );
      expect(texto(pagina.querySelector('.documento__como-ler'))).toMatch(/^Como ler:/);
    });

    it('mostra as duas seções com a quantidade de contratos, na ordem do PDF', () => {
      const titulos = Array.from(pagina.querySelectorAll('.secao__titulo')).map(texto);
      expect(titulos).toEqual(['Prazo vigente (11)', 'Prazo encerrado - confirmar situação (13)']);

      const secoes = pagina.querySelectorAll('section.secao');
      expect(secoes[0].querySelectorAll('tbody tr').length).toBe(11);
      expect(secoes[1].querySelectorAll('tbody tr').length).toBe(13);

      const pastas = Array.from(pagina.querySelectorAll('tbody tr')).map((tr) => tr.getAttribute('data-pasta'));
      expect(pastas).toEqual(lista.contratos.map((c) => c.pasta));
    });

    it('usa as colunas do PDF em cada tabela', () => {
      for (const tabela of Array.from(pagina.querySelectorAll('table'))) {
        expect(Array.from(tabela.querySelectorAll('th')).map(texto)).toEqual([
          'Pasta',
          'Imóvel',
          'Início',
          'Fim',
          'Locatários (como no contrato)',
          'Observação',
        ]);
      }
    });

    it('mostra a linha do contrato 12JD0404 como no PDF', () => {
      const celulas = Array.from(pagina.querySelectorAll('tr[data-pasta="12JD0404"] td')).map(texto);
      expect(celulas[0]).toBe('12JD0404');
      expect(celulas[1]).toBe('0404 Jardim');
      expect(celulas[2]).toBe('14/04/2025');
      expect(celulas[3]).toBe('14/10/2028');
      const locatarios = Array.from(pagina.querySelectorAll('tr[data-pasta="12JD0404"] .locatario')).map(texto);
      expect(locatarios).toEqual(['Adriano Sampaio Silva (casado)', 'Camila Araujo Sampaio (casada)']);
      expect(celulas[5]).toBe('Início difere da planilha (14/04/2026).');
    });

    it('mostra o locatário sem estado civil sem parênteses vazios', () => {
      const linha = pagina.querySelector('tr[data-pasta="15JD1401"]');
      expect(texto(linha?.querySelector('.tabela__locatarios') ?? null)).toBe('Marcos Antônio Amorim');
      expect(linha?.querySelector('.locatario__civil')).toBeNull();
      expect(texto(linha?.querySelector('.tabela__observacao') ?? null)).toBe('Estado civil não consta.');
    });

    it('é somente leitura: não tem campos editáveis', () => {
      expect(pagina.querySelectorAll('input, textarea, select, [contenteditable]').length).toBe(0);
    });

    it('rotula cada célula para o layout em cartões no celular', () => {
      const linha = pagina.querySelector('tr[data-pasta="12JD0404"]');
      const rotulos = Array.from(linha?.querySelectorAll('td') ?? []).map((td) => td.getAttribute('data-rotulo'));
      expect(rotulos).toEqual(['Pasta', 'Imóvel', 'Início', 'Fim', 'Locatários (como no contrato)', 'Observação']);
    });
  });

  it('mostra uma mensagem quando a lista não carrega', async () => {
    const pagina = await criarPagina(() => throwError(() => new Error('falhou')));
    expect(texto(pagina.querySelector('[role="alert"]'))).toContain('Não foi possível carregar a lista de contratos.');
    expect(pagina.querySelector('table')).toBeNull();
  });

  describe('Compartilhar', () => {
    it('abre o compartilhamento do aparelho quando existe', async () => {
      const share = vi.fn().mockResolvedValue(undefined);
      definirNoNavigator('share', share);
      const pagina = await criarPagina(() => of(lista as ListaContratos));

      (pagina.querySelector('.cabecalho__compartilhar') as HTMLButtonElement).click();
      await Promise.resolve();

      expect(share).toHaveBeenCalledWith({
        title: 'Contratos de locação - Condomínio Parque Tropical',
        url: location.href,
      });
    });

    it('copia o link e avisa quando o aparelho não tem compartilhamento', async () => {
      definirNoNavigator('share', undefined);
      const writeText = vi.fn().mockResolvedValue(undefined);
      definirNoNavigator('clipboard', { writeText });
      const pagina = await criarPagina(() => of(lista as ListaContratos));
      const abrir = vi.spyOn(TestBed.inject(MatSnackBar), 'open');

      (pagina.querySelector('.cabecalho__compartilhar') as HTMLButtonElement).click();
      await vi.waitFor(() => expect(abrir).toHaveBeenCalled());

      expect(writeText).toHaveBeenCalledWith(location.href);
      expect(abrir.mock.calls[0][0]).toBe('Link copiado');
    });

    it('avisa quando não consegue copiar o link', async () => {
      definirNoNavigator('share', undefined);
      definirNoNavigator('clipboard', { writeText: vi.fn().mockRejectedValue(new Error('negado')) });
      const pagina = await criarPagina(() => of(lista as ListaContratos));
      const abrir = vi.spyOn(TestBed.inject(MatSnackBar), 'open');

      (pagina.querySelector('.cabecalho__compartilhar') as HTMLButtonElement).click();
      await vi.waitFor(() => expect(abrir).toHaveBeenCalled());

      expect(abrir.mock.calls[0][0]).toBe('Não foi possível copiar o link.');
    });
  });

  describe('Publicação (URL pública)', () => {
    const urlPublica = () => location.origin + '/publico/contratos';
    const interruptor = (pagina: HTMLElement) => pagina.querySelector('button[role="switch"]') as HTMLButtonElement;
    const aguardar = (fn: () => void) => vi.waitFor(fn);

    it('mostra "Não publicada." e nenhum endereço quando está desligada', async () => {
      const pagina = await criarPagina(() => of(lista as ListaContratos));
      expect(texto(pagina.querySelector('.publicacao'))).toContain('Não publicada.');
      expect(interruptor(pagina).getAttribute('aria-checked')).toBe('false');
      expect(pagina.querySelector('.publicacao__url')).toBeNull();
    });

    it('mostra "Publicada." com o endereço público e o botão de copiar quando está ligada', async () => {
      const pagina = await criarPagina(() => of(lista as ListaContratos), {
        estado: () => of(true),
        definir: (p) => of(p),
      });
      expect(texto(pagina.querySelector('.publicacao'))).toContain('Publicada.');
      expect(interruptor(pagina).getAttribute('aria-checked')).toBe('true');
      expect(texto(pagina.querySelector('.publicacao__url'))).toBe(urlPublica());
      expect(pagina.querySelector('.publicacao__copiar')).not.toBeNull();
    });

    it('esconde o controle quando não consegue saber o estado da publicação', async () => {
      const pagina = await criarPagina(() => of(lista as ListaContratos), {
        estado: () => throwError(() => new Error('sem servidor')),
        definir: (p) => of(p),
      });
      expect(pagina.querySelector('.publicacao')).toBeNull();
      expect(pagina.querySelector('table')).not.toBeNull();
    });

    it('liga a publicação, mostra o endereço e avisa', async () => {
      const definir = vi.fn((p: boolean) => of(p));
      const pagina = await criarPagina(() => of(lista as ListaContratos), { estado: () => of(false), definir });
      const abrir = vi.spyOn(TestBed.inject(MatSnackBar), 'open');

      interruptor(pagina).click();
      await aguardar(() => expect(texto(pagina.querySelector('.publicacao'))).toContain('Publicada.'));

      expect(definir).toHaveBeenCalledWith(true);
      expect(texto(pagina.querySelector('.publicacao__url'))).toBe(urlPublica());
      expect(abrir.mock.calls.at(-1)?.[0]).toBe('Lista publicada');
    });

    it('desliga a publicação e some o endereço', async () => {
      const definir = vi.fn((p: boolean) => of(p));
      const pagina = await criarPagina(() => of(lista as ListaContratos), { estado: () => of(true), definir });

      interruptor(pagina).click();
      await aguardar(() => expect(texto(pagina.querySelector('.publicacao'))).toContain('Não publicada.'));

      expect(definir).toHaveBeenCalledWith(false);
      expect(pagina.querySelector('.publicacao__url')).toBeNull();
    });

    it('mantém o estado anterior e avisa quando não consegue alterar', async () => {
      const pagina = await criarPagina(() => of(lista as ListaContratos), {
        estado: () => of(false),
        definir: () => throwError(() => new Error('sem conexão')),
      });
      const abrir = vi.spyOn(TestBed.inject(MatSnackBar), 'open');

      interruptor(pagina).click();
      await aguardar(() => expect(abrir).toHaveBeenCalled());

      expect(abrir.mock.calls[0][0]).toBe('Não foi possível alterar a publicação.');
      expect(texto(pagina.querySelector('.publicacao'))).toContain('Não publicada.');
      expect(interruptor(pagina).getAttribute('aria-checked')).toBe('false');
    });

    it('Compartilhar envia o endereço público quando a publicação está ligada', async () => {
      const share = vi.fn().mockResolvedValue(undefined);
      definirNoNavigator('share', share);
      const pagina = await criarPagina(() => of(lista as ListaContratos), {
        estado: () => of(true),
        definir: (p) => of(p),
      });

      (pagina.querySelector('.cabecalho__compartilhar') as HTMLButtonElement).click();
      await Promise.resolve();

      expect(share).toHaveBeenCalledWith({
        title: 'Contratos de locação - Condomínio Parque Tropical',
        url: urlPublica(),
      });
    });

    it('Compartilhar copia o endereço público quando ligada e sem compartilhamento nativo', async () => {
      definirNoNavigator('share', undefined);
      const writeText = vi.fn().mockResolvedValue(undefined);
      definirNoNavigator('clipboard', { writeText });
      const pagina = await criarPagina(() => of(lista as ListaContratos), {
        estado: () => of(true),
        definir: (p) => of(p),
      });
      const abrir = vi.spyOn(TestBed.inject(MatSnackBar), 'open');

      (pagina.querySelector('.cabecalho__compartilhar') as HTMLButtonElement).click();
      await vi.waitFor(() => expect(abrir).toHaveBeenCalled());

      expect(writeText).toHaveBeenCalledWith(urlPublica());
      expect(abrir.mock.calls[0][0]).toBe('Link copiado');
    });

    it('o botão "Copiar link" copia o endereço público', async () => {
      const writeText = vi.fn().mockResolvedValue(undefined);
      definirNoNavigator('clipboard', { writeText });
      const pagina = await criarPagina(() => of(lista as ListaContratos), {
        estado: () => of(true),
        definir: (p) => of(p),
      });

      (pagina.querySelector('.publicacao__copiar') as HTMLButtonElement).click();
      await vi.waitFor(() => expect(writeText).toHaveBeenCalledWith(urlPublica()));
    });
  });
});
