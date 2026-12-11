import { HttpErrorResponse } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs';
import lista from '../../../../public/data/lista-contratos.json';
import { ListaContratos } from './lista-contratos.model';
import { PublicacaoContratosService } from './publicacao-contratos.service';
import { PublicoContratosPage } from './publico-contratos-page';

async function abrir(listaPublica: () => Observable<ListaContratos>) {
  await TestBed.configureTestingModule({
    imports: [PublicoContratosPage],
    providers: [{ provide: PublicacaoContratosService, useValue: { listaPublica } }],
  }).compileComponents();
  const fixture = TestBed.createComponent(PublicoContratosPage);
  fixture.detectChanges();
  await fixture.whenStable();
  fixture.detectChanges();
  return fixture.nativeElement as HTMLElement;
}

const texto = (el: Element | null) => (el?.textContent ?? '').replace(/\s+/g, ' ').trim();

describe('PublicoContratosPage', () => {
  it('mostra a lista completa, somente leitura e sem controles do app', async () => {
    const pagina = await abrir(() => of(lista as ListaContratos));
    expect(texto(pagina.querySelector('.documento__empresa'))).toBe('Chaves Imobiliária');
    expect(Array.from(pagina.querySelectorAll('.secao__titulo')).map(texto)).toEqual([
      'Prazo vigente (11)',
      'Prazo encerrado - confirmar situação (13)',
    ]);
    expect(pagina.querySelectorAll('tbody tr').length).toBe(24);
    expect(pagina.querySelectorAll('input, textarea, select, button, mat-slide-toggle, a').length).toBe(0);
  });

  it('mostra "Esta lista não está disponível." quando o servidor responde 404', async () => {
    const pagina = await abrir(() => throwError(() => new HttpErrorResponse({ status: 404 })));
    expect(texto(pagina.querySelector('[role="status"]'))).toBe('Esta lista não está disponível.');
    expect(pagina.querySelector('table')).toBeNull();
  });

  it('mostra uma mensagem de erro quando a lista não carrega por outro motivo', async () => {
    const pagina = await abrir(() => throwError(() => new HttpErrorResponse({ status: 500 })));
    expect(texto(pagina.querySelector('[role="alert"]'))).toContain('Não foi possível carregar a lista de contratos.');
    expect(pagina.querySelector('table')).toBeNull();
  });
});
