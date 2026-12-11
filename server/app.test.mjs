import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { criarServidor } from './app.mjs';

const TOKEN = 'TokenDeTeste1234567890abcdefghij';
const sha256 = (t) => createHash('sha256').update(t).digest('hex');
const AGORA = new Date('2026-12-10T12:00:00Z');
const LISTA = { empresa: 'Imobiliária Exemplo', contratos: [] };

let pasta;
let estado;
let servidor;
let base;

function montarSite(expiraEm) {
  mkdirSync(join(pasta, 'data'), { recursive: true });
  writeFileSync(
    join(pasta, '.site-manifest.txt'),
    ['index.html', 'main-ABC123.js', 'reajustes.html', 'data/acesso.json', 'data/boletos.json',
      'data/extrato-financeiro.json', 'data/lista-contratos.json'].join('\n') + '\n'
  );
  writeFileSync(join(pasta, 'index.html'), '<app-root></app-root>');
  writeFileSync(join(pasta, 'main-ABC123.js'), 'console.log(1)');
  writeFileSync(join(pasta, 'reajustes.html'), '<h1>Reajustes</h1>');
  writeFileSync(join(pasta, 'data', 'boletos.json'), '{"mes":"09/2026"}');
  writeFileSync(join(pasta, 'data', 'extrato-financeiro.json'), '{"x":1}');
  writeFileSync(join(pasta, 'data', 'lista-contratos.json'), JSON.stringify(LISTA));
  writeFileSync(
    join(pasta, 'data', 'acesso.json'),
    JSON.stringify({ tokenHash: sha256(TOKEN), geradoEm: '2026-12-09T12:00:00Z', expiraEm })
  );
  // Arquivos da raiz que NÃO estão no manifesto e não podem ser servidos.
  writeFileSync(join(pasta, 'BOLETOS.pdf'), 'pdf');
  writeFileSync(join(pasta, 'token-acesso.txt'), TOKEN);
}

async function iniciar(expiraEm = '2026-12-11T12:00:00Z') {
  pasta = mkdtempSync(join(tmpdir(), 'site-'));
  estado = join(pasta, 'estado');
  montarSite(expiraEm);
  servidor = criarServidor({ raiz: pasta, estadoDir: estado, agora: () => AGORA });
  await new Promise((ok) => servidor.listen(0, '127.0.0.1', ok));
  base = `http://127.0.0.1:${servidor.address().port}`;
}

async function parar() {
  await new Promise((ok) => servidor.close(ok));
  rmSync(pasta, { recursive: true, force: true });
}

const comToken = (token = TOKEN) => ({ headers: { Authorization: `Bearer ${token}` } });

before(() => iniciar());
after(() => parar());

test('abre o app na raiz e nas rotas do app (fallback do index.html)', async () => {
  for (const caminho of ['/', '/boletos', '/publico/contratos']) {
    const r = await fetch(base + caminho);
    assert.equal(r.status, 200, caminho);
    assert.match(await r.text(), /app-root/);
  }
});

test('serve reajustes.html e acesso.json sem token', async () => {
  assert.equal((await fetch(base + '/reajustes.html')).status, 200);
  const acesso = await (await fetch(base + '/data/acesso.json')).json();
  assert.equal(acesso.tokenHash, sha256(TOKEN));
  assert.equal(JSON.stringify(acesso).includes(TOKEN), false);
});

test('arquivos fora do manifesto dão 404 (PDF, token-acesso.txt)', async () => {
  assert.equal((await fetch(base + '/BOLETOS.pdf')).status, 404);
  assert.equal((await fetch(base + '/token-acesso.txt')).status, 404);
  assert.equal((await fetch(base + '/server/app.mjs')).status, 404);
  assert.equal((await fetch(base + '/..%2Ftoken-acesso.txt')).status, 404);
});

test('dados protegidos recusam pedidos sem token ou com token errado', async () => {
  for (const caminho of ['/data/boletos.json', '/data/extrato-financeiro.json', '/data/lista-contratos.json']) {
    const semToken = await fetch(base + caminho);
    assert.equal(semToken.status, 401, caminho);
    assert.equal((await semToken.text()).includes('mes'), false);
    assert.equal((await fetch(base + caminho, comToken('outro-token'))).status, 401, caminho);
  }
});

test('dados protegidos saem com o token válido', async () => {
  const r = await fetch(base + '/data/boletos.json', comToken());
  assert.equal(r.status, 200);
  assert.deepEqual(await r.json(), { mes: '09/2026' });
  assert.equal(r.headers.get('cache-control'), 'no-store');
  assert.equal((await fetch(base + '/data/lista-contratos.json', comToken())).status, 200);
});

test('arquivos com hash no nome saem com cache longo', async () => {
  const r = await fetch(base + '/main-ABC123.js');
  assert.match(r.headers.get('cache-control'), /immutable/);
});

test('token expirado é recusado', async () => {
  await parar();
  await iniciar('2026-12-10T11:00:00Z');
  assert.equal((await fetch(base + '/data/boletos.json', comToken())).status, 401);
  assert.equal(
    (await fetch(base + ROTA, { method: 'PUT', ...comToken(), body: '{"publica":true}' })).status,
    401
  );
  await parar();
  await iniciar();
});

const ROTA = '/api/publicacao/contratos';

test('a publicação começa desligada e a lista pública dá 404', async () => {
  assert.deepEqual(await (await fetch(base + ROTA)).json(), { publica: false });
  const r = await fetch(base + '/api/publico/contratos');
  assert.equal(r.status, 404);
  assert.equal((await r.text()).includes('Imobiliária'), false);
});

test('PUT sem token ou com token inválido não muda o estado', async () => {
  const corpo = JSON.stringify({ publica: true });
  assert.equal((await fetch(base + ROTA, { method: 'PUT', body: corpo })).status, 401);
  assert.equal((await fetch(base + ROTA, { method: 'PUT', body: corpo, ...comToken('errado') })).status, 401);
  assert.deepEqual(await (await fetch(base + ROTA)).json(), { publica: false });
});

test('PUT com corpo inválido dá 400', async () => {
  const r = await fetch(base + ROTA, { method: 'PUT', ...comToken(), body: '{"publica":"sim"}' });
  assert.equal(r.status, 400);
});

test('ligar e desligar a publicação com token válido', async () => {
  const ligar = await fetch(base + ROTA, { method: 'PUT', ...comToken(), body: '{"publica":true}' });
  assert.deepEqual(await ligar.json(), { publica: true });
  assert.deepEqual(await (await fetch(base + ROTA)).json(), { publica: true });

  const publica = await fetch(base + '/api/publico/contratos');
  assert.equal(publica.status, 200);
  assert.deepEqual(await publica.json(), LISTA);
  // Boletos continuam exigindo token mesmo com a publicação ligada.
  assert.equal((await fetch(base + '/data/boletos.json')).status, 401);
  assert.equal((await fetch(base + '/data/extrato-financeiro.json')).status, 401);

  await fetch(base + ROTA, { method: 'PUT', ...comToken(), body: '{"publica":false}' });
  assert.deepEqual(await (await fetch(base + ROTA)).json(), { publica: false });
  assert.equal((await fetch(base + '/api/publico/contratos')).status, 404);
});

test('o estado persiste depois de reiniciar o servidor', async () => {
  await fetch(base + ROTA, { method: 'PUT', ...comToken(), body: '{"publica":true}' });
  await new Promise((ok) => servidor.close(ok));
  servidor = criarServidor({ raiz: pasta, estadoDir: estado, agora: () => AGORA });
  await new Promise((ok) => servidor.listen(0, '127.0.0.1', ok));
  base = `http://127.0.0.1:${servidor.address().port}`;
  assert.deepEqual(await (await fetch(base + ROTA)).json(), { publica: true });
  await fetch(base + ROTA, { method: 'PUT', ...comToken(), body: '{"publica":false}' });
});

test('arquivo de estado corrompido conta como desligada', async () => {
  writeFileSync(join(estado, 'publicacao.json'), '{nao é json');
  assert.deepEqual(await (await fetch(base + ROTA)).json(), { publica: false });
  assert.equal((await fetch(base + '/api/publico/contratos')).status, 404);
});

test('métodos não permitidos dão 405', async () => {
  assert.equal((await fetch(base + '/boletos', { method: 'POST' })).status, 405);
  assert.equal((await fetch(base + ROTA, { method: 'DELETE' })).status, 405);
});
