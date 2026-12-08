# app-navigation Specification

## Purpose

Define o menu de navegação inferior do app e a tela que o app abre por padrão: quais telas têm botão no menu, quais ficam ocultas e como as telas ocultas continuam acessíveis pelo endereço.

## Requirements

### Requirement: Itens do menu: Boletos e Contratos
O menu de navegação inferior do app SHALL exibir, nesta ordem, os itens "Boletos" e "Contratos", cada um com ícone e rótulo. O item "Contratos" SHALL levar à tela de Contratos (`/contratos`). Os itens "Dashboard" e "Financeiro" SHALL ficar ocultos do menu, e o item "Checagem" SHALL NOT existir mais. O menu SHALL continuar oculto na tela de login.

#### Scenario: Menu exibe Boletos e Contratos
- **WHEN** o usuário, com sessão válida, está em qualquer tela do app
- **THEN** o menu de navegação exibe somente os itens "Boletos" e "Contratos", cada um com ícone e rótulo, e não exibe "Checagem", "Dashboard" nem "Financeiro"

#### Scenario: Item da tela atual destacado como ativo
- **WHEN** o usuário está na tela de Boletos ou na tela de Contratos
- **THEN** o item correspondente a essa tela aparece destacado como ativo no menu

#### Scenario: Navegar pelo menu
- **WHEN** o usuário toca no item "Boletos" ou "Contratos" do menu
- **THEN** o app exibe a tela correspondente

#### Scenario: Menu oculto na tela de login
- **WHEN** o usuário está na tela de login
- **THEN** o menu de navegação não é exibido

### Requirement: App abre na tela de Boletos
Ao abrir o app pela raiz, sem nenhum caminho específico, ou por um endereço que não corresponde a nenhuma tela, o sistema SHALL exibir a tela de Boletos, desde que haja sessão válida.

#### Scenario: Raiz abre Boletos
- **WHEN** um usuário com sessão válida abre o app pela URL raiz
- **THEN** o app exibe a tela de Boletos, no endereço `/boletos`

#### Scenario: Entrada logo após o login
- **WHEN** o usuário informa um token válido na tela de login
- **THEN** o app exibe a tela de Boletos

#### Scenario: Endereço desconhecido
- **WHEN** um usuário com sessão válida abre um endereço que não corresponde a nenhuma tela do app
- **THEN** o app exibe a tela de Boletos

### Requirement: Telas ocultas do menu continuam acessíveis pelo endereço
As telas de Dashboard e Financeiro SHALL continuar existindo, com o mesmo conteúdo, nos endereços `/dashboard` e `/financeiro`, e SHALL seguir as mesmas regras de acesso das demais telas do app, mesmo sem botão no menu.

#### Scenario: Abrir tela oculta com sessão válida
- **WHEN** um usuário com sessão válida abre diretamente o endereço `/dashboard` ou `/financeiro`
- **THEN** o app exibe a tela correspondente (Dashboard ou Financeiro), com o mesmo conteúdo de antes

#### Scenario: Abrir tela oculta sem sessão válida
- **WHEN** um usuário sem sessão válida abre diretamente o endereço `/dashboard` ou `/financeiro`
- **THEN** o app redireciona para a tela de login, como acontece com qualquer outra tela do app

### Requirement: Endereço antigo da Checagem leva para Contratos
O endereço `/checagem`, e qualquer endereço abaixo dele, SHALL levar à tela de Contratos (`/contratos`), seguindo as mesmas regras de acesso.

#### Scenario: Abrir o endereço antigo
- **WHEN** um usuário com sessão válida abre `/checagem` ou `/checagem/EX0001`
- **THEN** o app exibe a tela de Contratos, no endereço `/contratos`
