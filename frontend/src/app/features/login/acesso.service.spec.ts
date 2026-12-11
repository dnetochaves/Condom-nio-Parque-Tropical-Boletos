import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { AcessoInfo } from './acesso.model';
import { AcessoService, sha256Hex } from './acesso.service';
import { instalarArmazenamentoFalso } from './armazenamento-falso.testing';

const TOKEN = 'TokenDeTeste1234567890abcdefghij';
const FUTURO = '2999-01-01T00:00:00Z';
const PASSADO = '2000-01-01T00:00:00Z';

async function acessoCom(expiraEm: string): Promise<AcessoInfo> {
  return { tokenHash: await sha256Hex(TOKEN), geradoEm: '2026-12-09T12:00:00Z', expiraEm };
}

describe('AcessoService', () => {
  let service: AcessoService;

  beforeEach(() => {
    instalarArmazenamentoFalso();
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    service = TestBed.inject(AcessoService);
  });

  afterEach(() => vi.unstubAllGlobals());

  it('calcula o SHA-256 em hexadecimal minúsculo', async () => {
    expect(await sha256Hex('abc')).toBe('ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad');
  });

  it('reconhece o token vigente pelo resumo e rejeita outro', async () => {
    const acesso = await acessoCom(FUTURO);
    expect(await service.tokenCorreto(TOKEN, acesso)).toBe(true);
    expect(await service.tokenCorreto('outro-token', acesso)).toBe(false);
  });

  it('a sessão é válida com o token guardado vigente e dentro da validade', async () => {
    service.registrarLogin(TOKEN);
    expect(await service.sessaoValida(await acessoCom(FUTURO))).toBe(true);
  });

  it('a sessão é inválida sem token guardado, com token substituído ou expirado', async () => {
    expect(await service.sessaoValida(await acessoCom(FUTURO))).toBe(false);

    service.registrarLogin('token-antigo');
    expect(await service.sessaoValida(await acessoCom(FUTURO))).toBe(false);

    service.registrarLogin(TOKEN);
    expect(await service.sessaoValida(await acessoCom(PASSADO))).toBe(false);
  });
});
