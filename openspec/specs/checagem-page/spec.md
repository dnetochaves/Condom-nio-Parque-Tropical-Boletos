# checagem-page Specification

## Purpose

Define a tela de Checagem, reservada para a futura checagem de dados do app; por enquanto ela é só um espaço reservado com aviso de "em breve".

## Requirements

### Requirement: Tela de Checagem como espaço reservado
O app SHALL ter uma tela de Checagem no endereço `/checagem` que exibe um título ("Checagem") e um aviso curto, em linguagem simples, de que a checagem de dados ainda vai ser construída. A tela SHALL NOT exibir dados, formulários ou ações por enquanto.

#### Scenario: Abrir a tela de Checagem
- **WHEN** um usuário com sessão válida toca no item "Checagem" do menu ou abre o endereço `/checagem`
- **THEN** o app exibe a tela de Checagem com o título "Checagem" e o aviso de que a funcionalidade ainda vai ser construída

### Requirement: Tela de Checagem protegida pelo login
A tela de Checagem SHALL seguir as mesmas regras de acesso das demais telas do app.

#### Scenario: Abrir a Checagem sem sessão válida
- **WHEN** um usuário sem sessão válida abre o endereço `/checagem`
- **THEN** o app redireciona para a tela de login

### Requirement: Layout consistente com o restante do app
A tela de Checagem SHALL ser utilizável em largura de celular sem rolagem horizontal e SHALL seguir o mesmo padrão visual das demais telas (Angular Material, mesma paleta e o mesmo estilo de cabeçalho da tela de Boletos).

#### Scenario: Uso em largura de celular
- **WHEN** a tela de Checagem é aberta em uma largura de viewport típica de celular (ex.: 360-430px)
- **THEN** o título e o aviso são legíveis sem zoom e sem rolagem horizontal, e o menu inferior não cobre o conteúdo
