## REMOVED Requirements

### Requirement: Tela de Checagem protegida pelo login
**Reason**: A tela de Checagem deixa de existir. Seu lugar no menu é ocupado pela tela de Contratos.
**Migration**: A regra de acesso equivalente está em `contratos-lista-page` ("Tela de Contratos protegida pelo login"). O endereço `/checagem` leva para `/contratos` (ver `app-navigation`).

### Requirement: Layout consistente com o restante do app
**Reason**: A tela de Checagem deixa de existir.
**Migration**: O layout da tela que a substitui está em `contratos-lista-page` ("Layout em celular e desktop").

### Requirement: Tela de Checagem hospeda a validação de contratos
**Reason**: A validação de contratos foi descontinuada. O que precisa ser compartilhado é a lista de contratos do PDF da Chaves Imobiliária.
**Migration**: Use a tela de Contratos (`/contratos`, spec `contratos-lista-page`).
