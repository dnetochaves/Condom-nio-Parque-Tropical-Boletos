## 1. Servidor

- [x] 1.1 Criar `server/server.mjs` (Node sem dependências) que serve só os arquivos do `.site-manifest.txt`, com fallback do `index.html` para as rotas do app, `Cache-Control` por tipo de arquivo, `PORT` e `STATE_DIR`; criar o `package.json` da raiz (`start`, `engines.node >= 22`) e verificar com `node server/server.mjs` que `/`, `/boletos`, `/reajustes.html` abrem e que `/token-acesso.txt` e um PDF da raiz dão 404
- [x] 1.2 Implementar a conferência do token no servidor (`Authorization: Bearer`, SHA-256 comparado com `tokenHash` por `timingSafeEqual`, checagem de `expiraEm`) e proteger `/data/boletos.json`, `/data/extrato-financeiro.json` e `/data/lista-contratos.json`; verificar com testes `node --test` para sem token, token errado, expirado e válido
- [x] 1.3 Implementar `GET`/`PUT /api/publicacao/contratos` (estado em `${STATE_DIR}/publicacao.json`, gravação atômica, padrão desligada) e `GET /api/publico/contratos` (200 com a lista se ligada, 404 se desligada); verificar com testes `node --test` incluindo `PUT` sem token, persistência após reiniciar e arquivo de estado ausente ou corrompido
- [x] 1.4 Adicionar o script `npm test` da raiz para os testes do servidor, o `STATE_DIR` local padrão no `.gitignore` e uma configuração `servidor` no `.claude/launch.json` (porta 3000); verificar que `npm test` passa e que o preview do servidor sobe

## 2. Token só com resumo

- [x] 2.1 Alterar `scripts/gerar_token_acesso.py` para gravar `{ tokenHash, geradoEm, expiraEm }` nos dois `acesso.json`, mostrar o token só no terminal e não escrever `token-acesso.txt`; adicionar `token-acesso.txt` ao `.gitignore` e removê-lo do índice do git; verificar rodando o script e conferindo que nenhum arquivo versionado contém o texto do token
- [x] 2.2 Atualizar `AcessoInfo`, `AcessoService` (SHA-256 com `crypto.subtle`, `sessaoValida` assíncrona), `authGuard` e `LoginPage` para comparar pelo resumo, mantendo as mensagens atuais; verificar com os testes existentes de login e guard adaptados, mais testes de token correto, errado e expirado

## 3. Frontend

- [x] 3.1 Criar o interceptor HTTP que acrescenta o token a `data/` e `api/` (exceto `data/acesso.json`, `GET api/publicacao/contratos` e `api/publico/contratos`) e registrá-lo em `app.config.ts`; verificar com testes do interceptor (envia, não envia nos públicos, sem token guardado)
- [x] 3.2 Extrair de `ContratosPage` o componente `ListaContratosView` (cabeçalho, situação, "Como ler", seções, tabelas e cartões) e usá-lo na tela atual; verificar que os testes atuais de `ContratosPage` passam sem mudança de comportamento
- [x] 3.3 Criar `PublicoContratosPage` e a rota lazy `/publico/contratos` sem `authGuard`, esconder o menu inferior nessa rota, com os estados carregando, disponível, indisponível ("Esta lista não está disponível.") e erro; verificar com testes de componente e de rota (sem sessão, ligada e desligada)
- [x] 3.4 Adicionar a `PublicacaoContratosService` e o liga/desliga (`mat-slide-toggle`) na tela de Contratos, com o estado "Publicada"/"Não publicada", o endereço público com botão de copiar, e o aviso "Não foi possível alterar a publicação." com volta ao estado anterior em caso de falha; verificar com testes de componente (ligar, desligar, falha, estado inicial)
- [x] 3.5 Fazer "Compartilhar" usar o endereço público quando a publicação está ligada; verificar com testes dos dois casos e do aviso "Link copiado"
- [x] 3.6 Adicionar `proxy.conf.json` (`/api` para `localhost:3000`) ao `ng serve`; verificar no preview local, com o servidor e o `ng serve` rodando, que o liga/desliga funciona de ponta a ponta

## 4. Verificação e publicação

- [x] 4.1 Rodar `ng test --watch=false`, `npm test` da raiz e `ng build` sem erros e sem aviso de tamanho, e atualizar `README.md` e a skill/script de publicação se citarem `token-acesso.txt` ou a hospedagem estática
- [x] 4.2 Verificar no navegador (local, 360px e desktop) a tela de Contratos com o liga/desliga, a página pública ligada e desligada sem sessão, o login e as telas de boletos, sem erros no console
- [x] 4.3 Arquivar o change `add-token-login-gate`; no Railway criar o volume em `/estado` e a variável `STATE_DIR=/estado`; gerar o token novo, rodar `./scripts/publish-site.sh`, commit e push; depois do deploy, verificar no domínio publicado: login com o token novo, `/boletos`, `/reajustes.html`, `/data/boletos.json` sem token (recusado), ligar e desligar a publicação e abrir `/publico/contratos` sem login
