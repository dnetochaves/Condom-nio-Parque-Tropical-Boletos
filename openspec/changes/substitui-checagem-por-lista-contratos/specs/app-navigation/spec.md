## REMOVED Requirements

### Requirement: Itens do menu de navegação
**Reason**: O item "Checagem" é trocado por "Contratos". O requisito volta reescrito como "Itens do menu: Boletos e Contratos", porque um MODIFIED não pode remover o cenário "Menu exibe Boletos e Checagem".
**Migration**: Ver o requisito "Itens do menu: Boletos e Contratos".

## ADDED Requirements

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

### Requirement: Endereço antigo da Checagem leva para Contratos
O endereço `/checagem`, e qualquer endereço abaixo dele, SHALL levar à tela de Contratos (`/contratos`), seguindo as mesmas regras de acesso.

#### Scenario: Abrir o endereço antigo
- **WHEN** um usuário com sessão válida abre `/checagem` ou `/checagem/EX0001`
- **THEN** o app exibe a tela de Contratos, no endereço `/contratos`
