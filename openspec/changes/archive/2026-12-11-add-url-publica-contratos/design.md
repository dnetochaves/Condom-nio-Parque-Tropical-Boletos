## Context

O site é um app Angular compilado por `scripts/publish-site.sh` para a raiz do repositório (lista dos arquivos publicados em `.site-manifest.txt`) e servido pelo Railway como estático (projeto `considerate-victory`, builder Railpack, domínio `condom-nio-parque-tropical-boletos-production.up.railway.app`). Não há servidor próprio.

O login (`AcessoService`) baixa `data/acesso.json` (token em texto puro, `geradoEm`, `expiraEm`) e compara no navegador. O mesmo token está em `token-acesso.txt`, versionado num repositório público. Os dados (`data/boletos.json`, `data/extrato-financeiro.json`, `data/lista-contratos.json`) são arquivos estáticos abertos a quem souber o endereço. Ver `proposal.md` para a motivação.

## Goals / Non-Goals

**Goals:**
- Um servidor mínimo no mesmo serviço e domínio, que guarda a publicação ligada/desligada e confere o token no servidor.
- Telas e login iguais para quem usa hoje, e fluxo de publicar (`publish-site.sh` + push) mantido.
- Falha segura: sem estado guardado, a publicação fica desligada.

**Non-Goals:**
- Contas de usuário, vários níveis de acesso ou registro de quem acessou.
- Banco de dados; um arquivo num volume basta para um único valor.
- Tornar o repositório privado (decisão do dono; registrado como limite na proposta).
- Mudar as regras de validade do token (2 dias) ou o fluxo mensal de boletos.

## Decisions

### Servidor Node sem dependências (`server/server.mjs`)
Usa só `node:http`, `node:fs` e `node:crypto`. Um `package.json` na raiz, com `"start": "node server/server.mjs"` e `engines.node` >= 22, faz o Railpack tratar o serviço como Node. O servidor lê `PORT` e `STATE_DIR`.
- *Alternativa: Express/Fastify*: mais conveniente, mas traz dependências e `npm install` no deploy para meia dúzia de rotas. Descartada.
- *Alternativa: manter estático + função externa (Cloudflare/Netlify)*: separa o estado do site e adiciona outra conta. Descartada pelo usuário em favor do Railway.

### Arquivos servidos: somente os do manifesto
O servidor serve apenas o que está em `.site-manifest.txt` (mais o `index.html` como fallback de rotas do app, como `/boletos` e `/publico/contratos`). Qualquer outro arquivo da raiz do repositório (PDFs, planilhas, scripts, `token-acesso.txt`) devolve 404. Hoje o servidor estático expõe tudo o que estiver versionado na raiz; isso passa a ser fechado de graça.

### Token: só o resumo no repositório e no site
`data/acesso.json` passa a `{ "tokenHash": "<sha256 hex>", "geradoEm", "expiraEm" }`. `scripts/gerar_token_acesso.py` gera o token, grava só o resumo e mostra o token no terminal; `token-acesso.txt` vai para o `.gitignore` e sai do repositório (`git rm --cached`). Com 32 caracteres aleatórios (~190 bits), o resumo não permite descobrir o token.
- Login no navegador: calcula o SHA-256 do que foi digitado (`crypto.subtle.digest`) e compara com `tokenHash`; as mensagens de erro e expiração ficam iguais. `sessaoValida` passa a ser assíncrona (o guard já devolve `Observable`).
- Servidor: recalcula o SHA-256 do token recebido e compara com `tokenHash` por `timingSafeEqual`, além de checar `expiraEm`. Lê `data/acesso.json` do disco com cache pela data de modificação do arquivo.
- *Alternativa: token em variável de ambiente do Railway*: mais seguro, mas troca o fluxo de gerar token (passaria a depender do Railway a cada 2 dias). Descartada; o hash resolve o vazamento pelo repositório.

### API e arquivos protegidos
| Rota | Regra |
|---|---|
| `GET /data/boletos.json`, `/data/extrato-financeiro.json`, `/data/lista-contratos.json` | exige `Authorization: Bearer <token>` válido; sem isso, 401 |
| `GET /data/acesso.json` | público (só o resumo e as datas) |
| `GET /api/publicacao/contratos` | público; `{ "publica": boolean }` |
| `PUT /api/publicacao/contratos` | exige token; corpo `{ "publica": boolean }`; grava e devolve o novo estado |
| `GET /api/publico/contratos` | público; 200 com a lista se a publicação está ligada, 404 se desligada |
| `GET /reajustes.html` e os demais arquivos do manifesto | públicos |
Respostas de `/api` e `/data` saem com `Cache-Control: no-store`; os arquivos com hash no nome (`chunk-*.js`, `main-*.js`, `styles-*.css`) saem com cache longo; `index.html` sai sem cache.

### Estado da publicação em arquivo, num volume
`${STATE_DIR}/publicacao.json` = `{ "contratosPublico": boolean, "atualizadoEm": "<ISO>" }`, gravado de forma atômica (arquivo temporário + `rename`). Arquivo ausente ou ilegível = desligada. No Railway, um volume montado em `/estado` e a variável `STATE_DIR=/estado`; localmente, `STATE_DIR` padrão numa pasta ignorada pelo git.
- *Alternativa: Postgres do Railway*: serviço extra para guardar um booleano. Descartada.
- *Alternativa: estado no repositório (commit pelo app)*: precisaria de credencial do GitHub no servidor. Descartada.

### Frontend
- **Interceptor HTTP** (`provideHttpClient(withInterceptors(...))`): para pedidos a `data/` e `api/`, exceto os públicos (`data/acesso.json`, `GET api/publicacao/contratos`, `api/publico/contratos`), acrescenta `Authorization: Bearer <token guardado>`.
- **Componente de apresentação `ListaContratosView`**: recebe `ListaContratos` e desenha cabeçalho, situação, "Como ler", seções e tabelas/cartões (a parte atual da `ContratosPage`, que já não depende de login). `ContratosPage` (com barra, Compartilhar e liga/desliga) e a nova `PublicoContratosPage` o usam.
- **Rota `/publico/contratos`**: sem `authGuard`, carregada de forma lazy; o `App` esconde o menu inferior nessa rota (como já faz no login). Estados: carregando, disponível (lista), indisponível ("Esta lista não está disponível.") e erro de rede.
- **Liga/desliga**: `mat-slide-toggle` na tela de Contratos com o estado vindo de `GET /api/publicacao/contratos`; ao mudar, `PUT`; em caso de falha, volta ao estado anterior e mostra "Não foi possível alterar a publicação." Quando ligada, mostra o endereço `origin + '/publico/contratos'` com botão de copiar. "Compartilhar" usa esse endereço quando ligada.
- **Desenvolvimento local:** `ng serve` com `proxy.conf.json` enviando `/api` ao servidor local (`node server/server.mjs`, porta 3000); em desenvolvimento os arquivos de `/data` vêm do `ng serve`, sem token. Uma segunda configuração em `.claude/launch.json` sobe o servidor.

### Testes
- **Servidor (`node --test`):** `/data/*` sem token, com token errado, expirado e válido; manifesto como lista de arquivos permitidos (PDF/`token-acesso.txt` dão 404); `PUT` sem e com token; padrão desligada; persistência após reiniciar; `/api/publico/contratos` ligada e desligada; fallback do `index.html` para `/boletos`.
- **Angular:** login por resumo (correto, errado, expirado), interceptor, liga/desliga (sucesso e falha), página pública (disponível, indisponível, erro), "Compartilhar" com e sem publicação.

## Risks / Trade-offs

- [Tirar o site do modo estático pode derrubar o link dos moradores num deploy mal feito] → Aplicar com o volume e a variável já criados, conferir `/boletos`, `/reajustes.html` e `/data/acesso.json` logo após o deploy, e manter o rollback (reverter o commit volta ao estático).
- [Sem volume (ou volume perdido), a publicação volta a desligada] → Falha segura de propósito; a tela mostra "Não publicada" e basta ligar de novo.
- [O token atual está em texto puro no histórico do GitHub] → Gerar um token novo na migração; o antigo já deixa de valer e expira em 2 dias de qualquer forma.
- [O repositório continua público: `frontend/public/data/*.json` e `data/*.json` versionados ficam legíveis no GitHub] → Fora do alcance deste change; a proteção vale para o site. Tornar o repositório privado completa a proteção.
- [Um servidor próprio exige mais cuidado que o estático (disponibilidade, atualização do Node)] → Zero dependências, código pequeno e testado; `engines` fixa a versão mínima.
- [Quem tem o token pode ligar a URL pública e o link, uma vez conhecido, volta a funcionar se religarem] → É o comportamento pedido; o endereço é fixo. Se um dia precisar invalidar links antigos, um endereço com código aleatório regenerável pode ser outro change.
- [Token guardado em `localStorage` no navegador] → Igual a hoje.

## Migration Plan

1. Arquivar o change `add-token-login-gate` (spec `login-page` ainda não sincronizada).
2. Implementar e testar localmente, com o servidor e o `ng serve`.
3. No Railway: criar o volume montado em `/estado` e a variável `STATE_DIR=/estado` no serviço.
4. Gerar um token novo (agora só com o resumo), rodar `./scripts/publish-site.sh`, remover `token-acesso.txt` do índice do git, commit e push; o Railway reconstrói como Node.
5. Verificar no domínio publicado: login com o token novo, boletos, `/reajustes.html`, `/data/boletos.json` sem token (recusado), ligar e desligar a publicação e abrir `/publico/contratos` sem login.
6. Rollback: reverter o commit e publicar de novo; o serviço volta a ser estático e o `acesso.json` volta ao formato antigo (token em texto), então é preciso gerar um token novo depois do rollback.

## Open Questions

- Texto exato e visual do controle de publicação (rótulo "Publicar lista" e o aviso de que a URL fica aberta a qualquer pessoa); pode ser decidido na implementação sem mudar specs ou tarefas.
