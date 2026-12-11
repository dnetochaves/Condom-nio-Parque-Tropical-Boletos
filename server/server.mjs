// Ponto de entrada: `npm start` na raiz do repositório.
// PORT: porta (o Railway define). STATE_DIR: pasta do volume com o estado da publicação.
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { criarServidor } from './app.mjs';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const porta = Number(process.env.PORT) || 3000;
const estadoDir = process.env.STATE_DIR || join(raiz, 'estado-local');

criarServidor({ raiz, estadoDir }).listen(porta, '0.0.0.0', () => {
  console.log(`Servidor no ar na porta ${porta} (estado em ${estadoDir})`);
});
