import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { of } from 'rxjs';
import { App } from './app';
import { routes } from './app.routes';
import { AcessoService } from './features/login/acesso.service';
import { AcessoInfo } from './features/login/acesso.model';

function fakeAcessoService(
  sessaoValida: boolean
): Pick<AcessoService, 'carregar' | 'sessaoValida' | 'tokenGuardado'> {
  const acesso: AcessoInfo = { token: 'token-de-teste', geradoEm: '', expiraEm: '' };
  return {
    carregar: () => of(acesso),
    sessaoValida: () => sessaoValida,
    tokenGuardado: () => null,
  };
}

async function criarApp(sessaoValida: boolean) {
  await TestBed.configureTestingModule({
    imports: [App],
    providers: [provideRouter(routes), { provide: AcessoService, useValue: fakeAcessoService(sessaoValida) }],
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

  it('shows only the Boletos and Checagem tabs in the bottom navigation once authenticated', async () => {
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
    expect(rotulos[1]).toContain('Checagem');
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

  it('shows the contract validation entry point on Checagem, without the "em breve" notice', async () => {
    const fixture = await criarApp(true);
    const router = TestBed.inject(Router);

    await router.navigateByUrl('/checagem');
    fixture.detectChanges();
    await fixture.whenStable();

    const pagina = (fixture.nativeElement as HTMLElement).querySelector('app-checagem-page');
    expect(router.url).toBe('/checagem');
    expect(pagina?.textContent).toContain('Checagem');
    expect(pagina?.textContent).toContain('Abrir arquivo de contratos');
    expect(pagina?.textContent).not.toContain('Em breve');
  });

  for (const rota of ['/checagem/EX0001', '/checagem/EX0001/resumo']) {
    it(`sends ${rota} back to /checagem when no contracts file is loaded`, async () => {
      const fixture = await criarApp(true);
      const router = TestBed.inject(Router);

      await router.navigateByUrl(rota);
      fixture.detectChanges();

      expect(router.url).toBe('/checagem');
    });

    it(`redirects ${rota} to login without a valid session`, async () => {
      const fixture = await criarApp(false);
      const router = TestBed.inject(Router);

      await router.navigateByUrl(rota);
      fixture.detectChanges();

      expect(router.url).toBe('/login');
    });
  }

  for (const rota of ['/dashboard', '/financeiro', '/checagem']) {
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
