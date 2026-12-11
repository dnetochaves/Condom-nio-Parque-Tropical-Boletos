# acesso-servidor Specification

## Purpose

Garantir que o token de acesso seja conferido pelo servidor, e não só pelo navegador, para entregar os dados do app e para ligar ou desligar a URL pública, e que o token nunca fique em texto puro no repositório nem no site.

## Requirements

### Requirement: Servidor só entrega os dados com token válido
O servidor SHALL entregar os arquivos de dados do app (lista de contratos, boletos e extrato financeiro) somente a quem enviar o token de acesso vigente e dentro da validade. Pedidos sem token, com token incorreto ou com token expirado SHALL receber recusa e nenhum dado. A única exceção é a lista de contratos quando a publicação da URL pública está ligada (ver `contratos-url-publica`).

#### Scenario: Pedir dados sem token
- **WHEN** alguém pede diretamente o endereço do arquivo de boletos, do extrato ou da lista de contratos sem enviar o token, com a publicação desligada
- **THEN** o servidor recusa o pedido e não entrega o conteúdo do arquivo

#### Scenario: Pedir dados com token válido
- **WHEN** o app, com sessão válida, pede os dados de boletos, do extrato ou da lista de contratos
- **THEN** o servidor entrega os dados e as telas funcionam como antes

#### Scenario: Pedir dados com token expirado ou substituído
- **WHEN** o pedido envia um token já expirado ou substituído por um token novo
- **THEN** o servidor recusa o pedido

#### Scenario: Lista de contratos com a publicação ligada
- **WHEN** a publicação está ligada e alguém sem token pede a lista de contratos pela página pública
- **THEN** o servidor entrega somente a lista de contratos; boletos e extrato continuam exigindo o token

### Requirement: Só quem tem o token liga ou desliga a publicação
O servidor SHALL aceitar a mudança do estado da publicação somente com token válido. Ler o estado atual ("ligada" ou "desligada") não exige token, para a página pública saber o que mostrar.

#### Scenario: Mudar a publicação sem token
- **WHEN** alguém tenta ligar ou desligar a publicação sem token ou com token inválido
- **THEN** o servidor recusa e o estado da publicação não muda

#### Scenario: Mudar a publicação com token válido
- **WHEN** o app, com sessão válida, liga ou desliga a publicação
- **THEN** o servidor guarda o novo estado

### Requirement: Token nunca em texto puro no repositório nem no site
O repositório e o site publicado SHALL guardar, para o token vigente, apenas um resumo irreversível dele e as datas de geração e de expiração, nunca o texto do token. O login SHALL continuar igual para quem usa: digitar o token, com as mesmas mensagens para token incorreto e expirado. O processo de gerar um novo token SHALL mostrar o token em texto apenas ao dono, no momento da geração, e SHALL NOT gravá-lo em arquivo versionado.

#### Scenario: Conteúdo publicado do acesso
- **WHEN** alguém abre o arquivo de acesso publicado no site ou no repositório
- **THEN** ele contém o resumo do token e as datas, e não contém o texto do token

#### Scenario: Gerar um novo token
- **WHEN** o dono gera um novo token
- **THEN** o token em texto aparece só para ele nessa execução, o token anterior deixa de valer e nenhum arquivo versionado passa a conter o texto do novo token

#### Scenario: Login com o token vigente
- **WHEN** o usuário digita o token vigente, dentro da validade, na tela de login
- **THEN** ele entra normalmente

### Requirement: Página de reajustes continua pública
A página estática de reajustes (`/reajustes.html`) SHALL continuar acessível sem token.

#### Scenario: Abrir reajustes sem token
- **WHEN** alguém abre `/reajustes.html` sem token
- **THEN** a página é mostrada normalmente

### Requirement: Endereço do site não muda
O servidor SHALL servir o app no mesmo domínio já usado hoje, e endereços do app (por exemplo, `/boletos` e `/contratos`) SHALL continuar abrindo o app quando acessados diretamente.

#### Scenario: Abrir o app pelo domínio de hoje
- **WHEN** um morador abre o domínio já em uso, ou um endereço do app como `/boletos`
- **THEN** o app abre normalmente
