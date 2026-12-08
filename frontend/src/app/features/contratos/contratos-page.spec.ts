import { TestBed } from '@angular/core/testing';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Observable, of, throwError } from 'rxjs';
import lista from '../../../../public/data/lista-contratos.json';
import { ContratosPage } from './contratos-page';
import { ListaContratos } from './lista-contratos.model';
import { ListaContratosService } from './lista-contratos.service';

async function criarPagina(carregar: () => Observable<ListaContratos>) {
  await TestBed.configureTestingModule({
    imports: [ContratosPage],
    providers: [{ provide: ListaContratosService, useValue: { carregar } }],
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
});
