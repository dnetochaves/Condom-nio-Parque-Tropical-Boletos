import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter, Router } from '@angular/router';
import { sha256Hex } from './acesso.service';
import { instalarArmazenamentoFalso } from './armazenamento-falso.testing';
import { LoginPage } from './login-page';

const TOKEN = 'TokenDeTeste1234567890abcdefghij';

async function abrirLogin(expiraEm: string, tokenGuardado?: string) {
  instalarArmazenamentoFalso();
  if (tokenGuardado) localStorage.setItem('pqt-acesso-token', tokenGuardado);
  TestBed.configureTestingModule({
    imports: [LoginPage],
    providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(LoginPage);
  fixture.detectChanges();
  TestBed.inject(HttpTestingController)
    .expectOne((req) => req.url.startsWith('data/acesso.json'))
    .flush({ tokenHash: await sha256Hex(TOKEN), geradoEm: '2026-12-09T12:00:00Z', expiraEm });
  await fixture.whenStable();
  fixture.detectChanges();
  const el = fixture.nativeElement as HTMLElement;
  const entrar = async (texto: string) => {
    (el.querySelector('input') as HTMLInputElement).value = texto;
    (el.querySelector('.botao-entrar') as HTMLButtonElement).click();
    await vi.waitFor(() => expect(el.querySelector('.erro') || navegou.mock.calls.length).toBeTruthy());
    fixture.detectChanges();
  };
  const navegou = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
  return { el, entrar, navegou, fixture };
}

describe('LoginPage', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('entra com o token vigente, guarda a sessão e vai para a tela inicial', async () => {
    const { entrar, navegou } = await abrirLogin('2999-01-01T00:00:00Z');
    await entrar(`  ${TOKEN}  `);
    expect(localStorage.getItem('pqt-acesso-token')).toBe(TOKEN);
    expect(navegou).toHaveBeenCalledWith('/');
  });

  it('mostra "Token incorreto." para outro token', async () => {
    const { el, entrar, navegou } = await abrirLogin('2999-01-01T00:00:00Z');
    await entrar('token-errado');
    expect(el.querySelector('.erro')?.textContent).toContain('Token incorreto.');
    expect(localStorage.getItem('pqt-acesso-token')).toBeNull();
    expect(navegou).not.toHaveBeenCalled();
  });

  it('mostra que o token expirou quando é o vigente mas passou da validade', async () => {
    const { el, entrar } = await abrirLogin('2000-01-01T00:00:00Z');
    await entrar(TOKEN);
    expect(el.querySelector('.erro')?.textContent).toContain('expirou');
    expect(localStorage.getItem('pqt-acesso-token')).toBeNull();
  });

  it('avisa que o token guardado expirou quando a sessão antiga não vale mais', async () => {
    const { el, fixture } = await abrirLogin('2999-01-01T00:00:00Z', 'token-antigo');
    await vi.waitFor(() => {
      fixture.detectChanges();
      expect(el.querySelector('.instrucao--aviso')?.textContent).toContain('Seu token de acesso expirou');
    });
  });

  it('não mostra aviso quando não há token guardado', async () => {
    const { el } = await abrirLogin('2999-01-01T00:00:00Z');
    expect(el.querySelector('.instrucao--aviso')).toBeNull();
  });
});
