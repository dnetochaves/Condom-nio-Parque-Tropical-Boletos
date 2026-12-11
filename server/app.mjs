// Servidor do site: serve os arquivos publicados (lista em .site-manifest.txt),
// confere o token de acesso no servidor e guarda se a URL pública de Contratos
// está ligada. Sem dependências: só módulos do Node.
import { createServer } from 'node:http';
import { createHash, timingSafeEqual } from 'node:crypto';
import { readFileSync, existsSync, mkdirSync, writeFileSync, renameSync } from 'node:fs';
import { join, extname } from 'node:path';

const TIPOS = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.ico': 'image/x-icon',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

// Arquivos de dados que só saem com o token (a lista de contratos também sai,
// sem token, pela rota pública, quando a publicação está ligada).
const DADOS_PROTEGIDOS = new Set([
  '/data/boletos.json',
  '/data/extrato-financeiro.json',
  '/data/lista-contratos.json',
]);

const ROTA_PUBLICACAO = '/api/publicacao/contratos';
const ROTA_PUBLICO = '/api/publico/contratos';

const sha256 = (texto) => createHash('sha256').update(texto).digest('hex');

function responderJson(res, status, corpo, metodo = 'GET') {
  const texto = JSON.stringify(corpo);
  res.writeHead(status, {
    'Content-Type': TIPOS['.json'],
    'Content-Length': Buffer.byteLength(texto),
    'Cache-Control': 'no-store',
  });
  res.end(metodo === 'HEAD' ? undefined : texto);
}

function lerJson(caminho) {
  try {
    return JSON.parse(readFileSync(caminho, 'utf8'));
  } catch {
    return null;
  }
}

/**
 * @param {{ raiz: string, estadoDir?: string, agora?: () => Date }} opcoes
 */
export function criarServidor({ raiz, estadoDir = join(raiz, 'estado-local'), agora = () => new Date() }) {
  const arquivoManifesto = join(raiz, '.site-manifest.txt');
  const publicados = new Set(
    (existsSync(arquivoManifesto) ? readFileSync(arquivoManifesto, 'utf8') : '')
      .split('\n')
      .map((linha) => linha.trim())
      .filter(Boolean)
      .map((relativo) => '/' + relativo)
  );
  const arquivoEstado = join(estadoDir, 'publicacao.json');

  const publicacaoLigada = () => lerJson(arquivoEstado)?.contratosPublico === true;

  function gravarPublicacao(ligada) {
    mkdirSync(estadoDir, { recursive: true });
    const temporario = `${arquivoEstado}.${process.pid}.tmp`;
    writeFileSync(temporario, JSON.stringify({ contratosPublico: ligada, atualizadoEm: agora().toISOString() }));
    renameSync(temporario, arquivoEstado);
  }

  function tokenValido(req) {
    const cabecalho = req.headers.authorization ?? '';
    const encontrado = /^Bearer\s+(\S+)\s*$/.exec(cabecalho);
    if (!encontrado) return false;
    const acesso = lerJson(join(raiz, 'data', 'acesso.json'));
    if (!acesso || typeof acesso.tokenHash !== 'string' || !acesso.expiraEm) return false;
    if (!(agora() < new Date(acesso.expiraEm))) return false;
    const recebido = Buffer.from(sha256(encontrado[1]));
    const esperado = Buffer.from(acesso.tokenHash.toLowerCase());
    return recebido.length === esperado.length && timingSafeEqual(recebido, esperado);
  }

  function enviarArquivo(res, caminhoUrl, metodo, cache) {
    const conteudo = readFileSync(join(raiz, caminhoUrl));
    const extensao = extname(caminhoUrl);
    const comHash = /^\/(chunk|main|styles)-[A-Za-z0-9_-]+\.(js|css)$/.test(caminhoUrl);
    res.writeHead(200, {
      'Content-Type': TIPOS[extensao] ?? 'application/octet-stream',
      'Content-Length': conteudo.length,
      'Cache-Control': cache ?? (comHash ? 'public, max-age=31536000, immutable' : 'no-cache'),
    });
    res.end(metodo === 'HEAD' ? undefined : conteudo);
  }

  function lerCorpo(req) {
    return new Promise((resolve) => {
      const partes = [];
      let tamanho = 0;
      req.on('data', (parte) => {
        tamanho += parte.length;
        if (tamanho > 4096) req.destroy();
        else partes.push(parte);
      });
      req.on('end', () => {
        try {
          resolve(JSON.parse(Buffer.concat(partes).toString('utf8')));
        } catch {
          resolve(null);
        }
      });
      req.on('error', () => resolve(null));
    });
  }

  async function tratar(req, res) {
    const metodo = req.method ?? 'GET';
    let caminho;
    try {
      caminho = decodeURIComponent(new URL(req.url ?? '/', 'http://localhost').pathname);
    } catch {
      return responderJson(res, 400, { erro: 'Endereço inválido.' });
    }

    if (caminho === ROTA_PUBLICACAO) {
      if (metodo === 'GET' || metodo === 'HEAD') {
        return responderJson(res, 200, { publica: publicacaoLigada() }, metodo);
      }
      if (metodo === 'PUT') {
        if (!tokenValido(req)) return responderJson(res, 401, { erro: 'Token inválido ou expirado.' });
        const corpo = await lerCorpo(req);
        if (!corpo || typeof corpo.publica !== 'boolean') {
          return responderJson(res, 400, { erro: 'Informe { "publica": true | false }.' });
        }
        gravarPublicacao(corpo.publica);
        return responderJson(res, 200, { publica: corpo.publica });
      }
      return responderJson(res, 405, { erro: 'Método não permitido.' });
    }

    if (metodo !== 'GET' && metodo !== 'HEAD') {
      return responderJson(res, 405, { erro: 'Método não permitido.' });
    }

    if (caminho === ROTA_PUBLICO) {
      if (!publicacaoLigada() || !publicados.has('/data/lista-contratos.json')) {
        return responderJson(res, 404, { erro: 'Lista não disponível.' }, metodo);
      }
      return enviarArquivo(res, '/data/lista-contratos.json', metodo, 'no-store');
    }

    if (DADOS_PROTEGIDOS.has(caminho) && !tokenValido(req)) {
      return responderJson(res, 401, { erro: 'Token inválido ou expirado.' }, metodo);
    }

    if (publicados.has(caminho)) {
      const semCache = DADOS_PROTEGIDOS.has(caminho) || caminho === '/data/acesso.json';
      return enviarArquivo(res, caminho, metodo, semCache ? 'no-store' : undefined);
    }

    // Rotas do app (/boletos, /publico/contratos...) abrem o index.html; qualquer
    // outro arquivo que não esteja publicado (PDF, planilha, script) dá 404.
    if (extname(caminho) === '' && !caminho.startsWith('/api/') && publicados.has('/index.html')) {
      return enviarArquivo(res, '/index.html', metodo);
    }
    return responderJson(res, 404, { erro: 'Não encontrado.' }, metodo);
  }

  return createServer((req, res) => {
    tratar(req, res).catch(() => {
      if (!res.headersSent) responderJson(res, 500, { erro: 'Erro interno.' });
      else res.end();
    });
  });
}
