import { TestBed } from '@angular/core/testing';
import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { instalarArmazenamentoFalso } from './armazenamento-falso.testing';
import { tokenInterceptor } from './token.interceptor';

describe('tokenInterceptor', () => {
  let http: HttpClient;
  let controle: HttpTestingController;

  function preparar(token?: string) {
    instalarArmazenamentoFalso();
    if (token) localStorage.setItem('pqt-acesso-token', token);
    TestBed.configureTestingModule({
      providers: [provideHttpClient(withInterceptors([tokenInterceptor])), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpClient);
    controle = TestBed.inject(HttpTestingController);
  }

  afterEach(() => vi.unstubAllGlobals());

  it('envia o token nos dados protegidos e na troca da publicação', () => {
    preparar('meu-token');
    http.get('data/boletos.json').subscribe();
    http.get('data/lista-contratos.json').subscribe();
    http.put('api/publicacao/contratos', { publica: true }).subscribe();
    for (const [url, metodo] of [
      ['data/boletos.json', 'GET'],
      ['data/lista-contratos.json', 'GET'],
      ['api/publicacao/contratos', 'PUT'],
    ]) {
      const req = controle.expectOne((r) => r.url === url && r.method === metodo);
      expect(req.request.headers.get('Authorization')).toBe('Bearer meu-token');
      req.flush({});
    }
  });

  it('não envia o token nos endereços abertos', () => {
    preparar('meu-token');
    http.get('data/acesso.json?t=1').subscribe();
    http.get('api/publicacao/contratos').subscribe();
    http.get('api/publico/contratos').subscribe();
    for (const url of ['data/acesso.json?t=1', 'api/publicacao/contratos', 'api/publico/contratos']) {
      const req = controle.expectOne(url);
      expect(req.request.headers.has('Authorization')).toBe(false);
      req.flush({});
    }
  });

  it('não envia o token para endereços fora de data/ e api/', () => {
    preparar('meu-token');
    http.get('https://outro.exemplo/data/x.json').subscribe();
    http.get('assets/x.json').subscribe();
    for (const url of ['https://outro.exemplo/data/x.json', 'assets/x.json']) {
      const req = controle.expectOne(url);
      expect(req.request.headers.has('Authorization')).toBe(false);
      req.flush({});
    }
  });

  it('segue sem cabeçalho quando não há token guardado', () => {
    preparar();
    http.get('data/boletos.json').subscribe();
    const req = controle.expectOne('data/boletos.json');
    expect(req.request.headers.has('Authorization')).toBe(false);
    req.flush({});
  });
});
