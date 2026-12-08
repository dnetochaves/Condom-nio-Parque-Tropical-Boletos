## REMOVED Requirements

### Requirement: Tela de Dashboard como tela inicial do app
**Reason**: O app passa a abrir na tela de Boletos; o Dashboard fica oculto do menu por enquanto, porque não será usado no momento.
**Migration**: A tela inicial passa a ser definida na capability `app-navigation` (requisito "App abre na tela de Boletos"). A tela de Dashboard continua disponível no endereço `/dashboard`.

### Requirement: Item de Dashboard no menu de navegação
**Reason**: O menu deixa de exibir Dashboard e Financeiro; passa a exibir Boletos e Checagem.
**Migration**: Os itens do menu passam a ser definidos na capability `app-navigation` (requisito "Itens do menu de navegação"). Para voltar a exibir o Dashboard no menu, uma nova mudança o reinclui nesse requisito.
