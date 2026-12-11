## MODIFIED Requirements

### Requirement: Somente leitura e compartilhável
A tela de Contratos SHALL ser somente leitura em relação à lista: ela SHALL NOT oferecer campos editáveis, marcações nem ações que alterem os contratos exibidos. O único controle que muda algo é o liga/desliga da URL pública (ver `contratos-url-publica`), que não altera a lista. A tela SHALL oferecer um botão "Compartilhar" que usa o compartilhamento nativo do aparelho, quando houver, com o título da lista e o endereço a compartilhar: o da URL pública quando a publicação está ligada, ou o da própria página quando está desligada. Sem compartilhamento nativo, o botão SHALL copiar esse endereço e avisar que o link foi copiado.

#### Scenario: Compartilhar no celular
- **WHEN** a pessoa toca em "Compartilhar" num aparelho com compartilhamento nativo
- **THEN** abre o compartilhamento do aparelho com o endereço a compartilhar (URL pública se ligada, senão o da página de Contratos)

#### Scenario: Compartilhar sem compartilhamento nativo
- **WHEN** a pessoa toca em "Compartilhar" num navegador sem compartilhamento nativo
- **THEN** o endereço a compartilhar é copiado e o app avisa "Link copiado"
