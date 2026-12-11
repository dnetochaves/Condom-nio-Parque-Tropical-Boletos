# contratos-url-publica Specification

## Purpose

Permitir que o dono compartilhe a lista de Contratos por uma URL pública, aberta sem login, e que quem tem o token a ligue e desligue quando quiser, com a URL desligada por padrão.

## Requirements

### Requirement: URL pública da lista de Contratos
O app SHALL ter uma URL pública da lista de Contratos em `/publico/contratos`. Com a publicação ligada, qualquer pessoa SHALL conseguir abrir essa URL sem token e sem login, e ver a mesma lista da tela de Contratos (cabeçalho, linha de situação, "Como ler", seções e tabelas), somente leitura. A página pública SHALL NOT mostrar o menu inferior, o liga/desliga nem links para as outras telas do app.

#### Scenario: Abrir a URL pública ligada sem login
- **WHEN** uma pessoa sem sessão abre `/publico/contratos` com a publicação ligada
- **THEN** o app mostra a lista de Contratos completa, sem pedir login e sem o menu inferior

#### Scenario: Layout da página pública
- **WHEN** a página pública é aberta em 360px de largura ou numa tela larga
- **THEN** ela usa o mesmo layout da tela de Contratos: cartões no celular e tabelas no desktop

### Requirement: Publicação desligada por padrão e sem a lista
A publicação SHALL começar desligada. Com a publicação desligada, `/publico/contratos` SHALL mostrar apenas a mensagem "Esta lista não está disponível." e SHALL NOT entregar nenhum dado da lista a quem não tem o token.

#### Scenario: Abrir a URL pública desligada
- **WHEN** uma pessoa sem sessão abre `/publico/contratos` com a publicação desligada
- **THEN** o app mostra "Esta lista não está disponível." e nenhum contrato

#### Scenario: Estado inicial
- **WHEN** a publicação nunca foi ligada
- **THEN** ela está desligada

### Requirement: Liga/desliga na tela de Contratos
A tela de Contratos, para quem tem sessão válida, SHALL mostrar um controle para ligar e desligar a publicação, com o estado atual ("Publicada" ou "Não publicada") e, quando ligada, o endereço completo da URL pública com a opção de copiá-lo. Ao mudar o controle, o app SHALL aplicar a mudança e confirmar o novo estado na tela.

#### Scenario: Ligar a publicação
- **WHEN** a pessoa com sessão válida liga a publicação na tela de Contratos
- **THEN** o estado passa a "Publicada", a tela mostra o endereço da URL pública e a página pública passa a mostrar a lista

#### Scenario: Desligar a publicação
- **WHEN** a pessoa com sessão válida desliga a publicação
- **THEN** o estado passa a "Não publicada" e, em seguida, a página pública mostra "Esta lista não está disponível." e deixa de entregar a lista

#### Scenario: Estado mantido entre acessos
- **WHEN** a publicação é ligada e, mais tarde, outra pessoa com sessão válida abre a tela de Contratos
- **THEN** o controle mostra "Publicada"

#### Scenario: Falha ao mudar o estado
- **WHEN** a mudança não pode ser aplicada (por exemplo, sem conexão)
- **THEN** o app avisa "Não foi possível alterar a publicação." e o controle volta ao estado anterior

### Requirement: Compartilhar usa o link público quando ligado
Com a publicação ligada, o botão "Compartilhar" da tela de Contratos SHALL compartilhar o endereço da URL pública. Com a publicação desligada, SHALL continuar compartilhando o endereço da própria tela de Contratos.

#### Scenario: Compartilhar com a publicação ligada
- **WHEN** a pessoa toca em "Compartilhar" com a publicação ligada
- **THEN** o endereço compartilhado ou copiado é o da URL pública `/publico/contratos`

#### Scenario: Compartilhar com a publicação desligada
- **WHEN** a pessoa toca em "Compartilhar" com a publicação desligada
- **THEN** o endereço compartilhado ou copiado é o da tela de Contratos, que exige login
