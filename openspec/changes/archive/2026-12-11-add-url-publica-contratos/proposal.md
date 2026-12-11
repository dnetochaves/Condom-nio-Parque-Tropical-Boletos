## Why

A lista de Contratos só pode ser vista por quem tem o token, e o dono precisa compartilhá-la com pessoas sem acesso ao app. Ele quer uma URL pública que possa ligar e desligar quando quiser. Hoje o site é só estático: não guarda esse estado, e o token e os dados ficam abertos a quem lê o repositório ou o endereço do arquivo, então qualquer um poderia ligar a URL.

## What Changes

- **Servidor Node pequeno no Railway** substitui a hospedagem estática. Ele serve o mesmo site, no mesmo domínio, e:
  - guarda num volume do Railway se a URL pública está ligada (padrão: desligada);
  - confere o token antes de entregar `data/lista-contratos.json`, `data/boletos.json` e `data/extrato-financeiro.json`, e antes de ligar ou desligar a URL pública;
  - continua servindo `reajustes.html` sem token.
- **URL pública `/publico/contratos`**: sem login e sem menu, mostra a mesma lista, somente leitura. Desligada, mostra que a lista não está disponível, e os dados não são entregues.
- **Liga/desliga na tela de Contratos** (só para quem entrou com o token): mostra o estado e o link público; "Compartilhar" passa a enviar o link público quando ele está ligado.
- **Token nunca em texto puro no repositório ou no site** — **BREAKING** para o fluxo de gerar token:
  - `data/acesso.json` passa a ter só o hash (SHA-256) do token, com as datas;
  - `token-acesso.txt` sai do repositório e vai para o `.gitignore`;
  - o script de gerar token só mostra o token para o dono na hora.
  O login continua igual para quem usa.
- O app envia o token guardado nas chamadas de dados (cabeçalho `Authorization`).

## Capabilities

### New Capabilities

- `contratos-url-publica`: URL pública da lista de Contratos, o liga/desliga e o comportamento com a URL ligada e desligada.
- `acesso-servidor`: o servidor confere o token para entregar dados e para ligar/desligar a URL pública; o token não fica em texto puro no repositório nem no site.

### Modified Capabilities

- `contratos-lista-page`: "Somente leitura e compartilhável" passa a incluir o liga/desliga da URL pública e o "Compartilhar" com o link público quando ligado.

## Impact

- **Novo:** `server/` na raiz (Node, sem dependências) e um `package.json` na raiz com o comando de início para o Railpack.
- **Railway:** o serviço `Condom-nio-Parque-Tropical-Boletos` (projeto `considerate-victory`) passa de estático para Node e ganha um volume para o estado da URL pública. O domínio não muda.
- **Frontend:**
  - interceptor HTTP com o token;
  - rota pública sem `authGuard` e sem menu;
  - liga/desliga na tela de Contratos;
  - login comparando o hash;
  - proxy do `ng serve` para o servidor local.
- **Scripts:** `gerar_token_acesso.py` grava só o hash; a skill de boletos não muda.
- **Limite:** o repositório do GitHub continua público, então os arquivos de dados commitados continuam visíveis lá. A proteção vale para o site; tornar o repositório privado completa isso.
- **Change pendente:** `add-token-login-gate` está completo, mas não foi arquivado. Convém arquivá-lo antes de aplicar este.
