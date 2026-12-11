import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { of } from 'rxjs';
import { App } from './app';
import { routes } from './app.routes';
import { AcessoService } from './features/login/acesso.service';
import { AcessoInfo } from './features/login/acesso.model';
import { ListaContratosService } from './features/contratos/lista-contratos.service';
import { ListaContratos } from './features/contratos/lista-contratos.model';
import { PublicacaoContratosService } from './features/contratos/publicacao-contratos.service';

function fakeAcessoService(
  sessaoValida: boolean
): Pick<AcessoService, 'carregar' | 'sessaoValida' | 'tokenGuardado'> {
  const acesso: AcessoInfo = { tokenHash: 'resumo-de-teste', geradoEm: '', expiraEm: '' };
  return {
    carregar: () => of(acesso),
    sessaoValida: () => Promise.resolve(sessaoValida),
    tokenGuardado: () => null,
  };
}

const listaDeTeste: ListaContratos = {
  empresa: 'Imobiliária Exemplo',
  titulo: 'Contratos de locação - Condomínio Parque Tropical',
  situacaoEm: '08/12/2026',
  proprietario: 'Proprietário Exemplo',
  comoLer: 'Como ler: texto de exemplo.',
  contratos: [],
};

async function criarApp(sessaoValida: boolean) {
  await TestBed.configureTestingModule({
    imports: [App],
    providers: [
      provideRouter(routes),
      { provide: AcessoService, useValue: fakeAcessoService(sessaoValida) },
      { provide: ListaContratosService, useValue: { carregar: () => of(listaDeTeste) } },
      {
        provide: PublicacaoContratosService,
        useValue: { listaPublica: () => of(listaDeTeste), estado: () => of(false), definir: () => of(false) },
      },
    ],
  }).compileComponents();
  return TestBed.createComponent(App);
}

describe('App', () => {
  it('should create the app', async () => {
    const fixture = await criarApp(false);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('hides the bottom navigation while on the login screen', async () => {
    const fixture = await criarApp(false);
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/login');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('.app-shell__nav-item').length).toBe(0);
  });

  it('redirects to login when there is no valid session', async () => {
    const fixture = await criarApp(false);
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/boletos');
    fixture.detectChanges();

    expect(router.url).toBe('/login');
  });

  it('shows only the Boletos and Contratos tabs in the bottom navigation once authenticated', async () => {
    const fixture = await criarApp(true);
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/');
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    const rotulos = Array.from(compiled.querySelectorAll('.app-shell__nav-item')).map((item) =>
      (item.textContent ?? '').trim()
    );
    expect(rotulos.length).toBe(2);
    expect(rotulos[0]).toContain('Boletos');
    expect(rotulos[1]).toContain('Contratos');
    expect(rotulos.some((rotulo) => rotulo.includes('Dashboard'))).toBe(false);
    expect(rotulos.some((rotulo) => rotulo.includes('Financeiro'))).toBe(false);
  });

  for (const rota of ['/', '/endereco-que-nao-existe']) {
    it(`opens Boletos when navigating to ${rota} with a valid session`, async () => {
      const fixture = await criarApp(true);
      const router = TestBed.inject(Router);

      await router.navigateByUrl(rota);
      fixture.detectChanges();

      expect(router.url).toBe('/boletos');
    });
  }

  it('opens the Contratos list by direct address with a valid session', async () => {
    const fixture = await criarApp(true);
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/contratos');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const pagina = (fixture.nativeElement as HTMLElement).querySelector('app-contratos-page');
    expect(router.url).toBe('/contratos');
    expect(pagina?.textContent).toContain('Contratos de locação - Condomínio Parque Tropical');
  });

  it('opens the public Contratos page without a session, with no bottom menu', async () => {
    const fixture = await criarApp(false);
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/publico/contratos');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(router.url).toBe('/publico/contratos');
    expect(compiled.querySelector('app-publico-contratos-page')?.textContent).toContain(
      'Contratos de locação - Condomínio Parque Tropical'
    );
    expect(compiled.querySelectorAll('.app-shell__nav-item').length).toBe(0);
  });

  for (const rota of ['/checagem', '/checagem/EX0001', '/checagem/EX0001/resumo']) {
    it(`redirects the old address ${rota} to /contratos`, async () => {
      const fixture = await criarApp(true);
      const router = TestBed.inject(Router);

      await router.navigateByUrl(rota);
      fixture.detectChanges();

      expect(router.url).toBe('/contratos');
    });
  }

  for (const rota of ['/dashboard', '/financeiro', '/contratos']) {
    it(`still opens ${rota} by direct address with a valid session`, async () => {
      const fixture = await criarApp(true);
      const router = TestBed.inject(Router);

      await router.navigateByUrl(rota);
      fixture.detectChanges();

      expect(router.url).toBe(rota);
    });

    it(`still redirects ${rota} to login without a valid session`, async () => {
      const fixture = await criarApp(false);
      const router = TestBed.inject(Router);

      await router.navigateByUrl(rota);
      fixture.detectChanges();

      expect(router.url).toBe('/login');
    });
  }
});
