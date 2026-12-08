# checagem-page Specification

## Purpose

Define a tela de Checagem, ponto de entrada da conferência de dados do app (hoje, a validação de contratos de locação).

## Requirements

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

### Requirement: Tela de Checagem hospeda a validação de contratos
O app SHALL manter a tela de Checagem no endereço `/checagem`, com o título "Checagem", como ponto de entrada da validação de contratos descrita na spec `contratos-validacao`. Ao abrir a tela sem arquivo de contratos carregado, o app SHALL mostrar uma explicação curta, em linguagem simples, e a ação para abrir o arquivo de contratos do aparelho. O aviso de "em breve" SHALL NOT aparecer mais.

#### Scenario: Abrir a Checagem sem arquivo carregado
- **WHEN** um usuário com sessão válida toca no item "Checagem" do menu ou abre o endereço `/checagem` sem ter carregado um arquivo de contratos
- **THEN** o app exibe a tela de Checagem com o título "Checagem", uma explicação curta da validação e o botão para abrir o arquivo de contratos, sem o aviso de "em breve"

#### Scenario: Abrir a Checagem com arquivo carregado
- **WHEN** um usuário com sessão válida volta para `/checagem` depois de carregar um arquivo de contratos válido na mesma visita
- **THEN** o app exibe a lista de contratos desse arquivo
