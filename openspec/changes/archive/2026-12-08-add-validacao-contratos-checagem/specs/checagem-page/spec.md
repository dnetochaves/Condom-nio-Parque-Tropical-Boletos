## REMOVED Requirements

### Requirement: Tela de Checagem como espaço reservado
**Reason**: A tela de Checagem agora hospeda a validação de contratos (capability `contratos-validacao`), então deixa de ser um aviso de "em breve" sem dados nem ações.
**Migration**: O comportamento passa a ser definido pelo requisito "Tela de Checagem hospeda a validação de contratos" e pela spec `contratos-validacao`.

## ADDED Requirements

### Requirement: Tela de Checagem hospeda a validação de contratos
O app SHALL manter a tela de Checagem no endereço `/checagem`, com o título "Checagem", como ponto de entrada da validação de contratos descrita na spec `contratos-validacao`. Ao abrir a tela sem arquivo de contratos carregado, o app SHALL mostrar uma explicação curta, em linguagem simples, e a ação para abrir o arquivo de contratos do aparelho. O aviso de "em breve" SHALL NOT aparecer mais.

#### Scenario: Abrir a Checagem sem arquivo carregado
- **WHEN** um usuário com sessão válida toca no item "Checagem" do menu ou abre o endereço `/checagem` sem ter carregado um arquivo de contratos
- **THEN** o app exibe a tela de Checagem com o título "Checagem", uma explicação curta da validação e o botão para abrir o arquivo de contratos, sem o aviso de "em breve"

#### Scenario: Abrir a Checagem com arquivo carregado
- **WHEN** um usuário com sessão válida volta para `/checagem` depois de carregar um arquivo de contratos válido na mesma visita
- **THEN** o app exibe a lista de contratos desse arquivo
