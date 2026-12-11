# contratos-lista-page Specification

## Purpose

Mostrar, como uma página do app que pode ser compartilhada por link, a lista de contratos de locação do Condomínio Parque Tropical preparada pela Chaves Imobiliária, com o mesmo conteúdo e a mesma organização do PDF "LISTA DE CONTRATOS - 08-12-2026".

## Requirements

### Requirement: Tela de Contratos reproduz a lista do PDF
O app SHALL ter uma tela "Contratos" no endereço `/contratos` que exibe, com o mesmo texto e na mesma ordem do PDF "LISTA DE CONTRATOS - 08-12-2026":
- **Cabeçalho:** o nome "Chaves Imobiliária" e o título "Contratos de locação - Condomínio Parque Tropical".
- **Linha de situação:** "Situação em 08/12/2026", o total de contratos com quantos têm prazo vigente e quantos têm prazo encerrado, e o nome do proprietário.
- **"Como ler":** o texto explicativo.
- **Seções:** a seção "Prazo vigente" seguida da seção "Prazo encerrado - confirmar situação", cada uma com a quantidade de contratos entre parênteses.

As quantidades da linha de situação e dos títulos das seções SHALL ser calculadas a partir dos contratos exibidos.

#### Scenario: Abrir a tela de Contratos
- **WHEN** um usuário com sessão válida abre `/contratos`
- **THEN** o app exibe o cabeçalho "Chaves Imobiliária", o título "Contratos de locação - Condomínio Parque Tropical", a linha "Situação em 08/12/2026 | 24 contratos: 11 com prazo vigente e 13 com prazo encerrado | Proprietário: …", o texto "Como ler", a seção "Prazo vigente (11)" e a seção "Prazo encerrado - confirmar situação (13)"

### Requirement: Tabela de cada seção com as colunas do PDF
Cada seção SHALL listar seus contratos na mesma ordem do PDF, com as colunas Pasta, Imóvel, Início, Fim, Locatários (como no contrato) e Observação. Os locatários SHALL aparecer um por linha, cada nome seguido do estado civil entre parênteses e com destaque mais fraco, quando o estado civil existir. Contratos com um só locatário, ou sem estado civil, SHALL aparecer como no PDF. Observações vazias SHALL deixar a célula em branco. As linhas SHALL ter fundo alternado: verde-claro na seção de prazo vigente e amarelo-claro na seção de prazo encerrado.

#### Scenario: Linha com dois locatários e observação
- **WHEN** a tela exibe o contrato da pasta 12JD0404
- **THEN** a linha mostra Imóvel "0404 Jardim", Início "14/04/2025", Fim "14/10/2028", os dois locatários com "(casado)" e "(casada)" e a observação "Início difere da planilha (14/04/2026)."

#### Scenario: Contrato sem estado civil
- **WHEN** a tela exibe o contrato da pasta 15JD1401
- **THEN** o locatário aparece só com o nome, sem parênteses, e a observação é "Estado civil não consta."

### Requirement: Somente leitura e compartilhável
A tela de Contratos SHALL ser somente leitura em relação à lista: ela SHALL NOT oferecer campos editáveis, marcações nem ações que alterem os contratos exibidos. O único controle que muda algo é o liga/desliga da URL pública (ver `contratos-url-publica`), que não altera a lista. A tela SHALL oferecer um botão "Compartilhar" que usa o compartilhamento nativo do aparelho, quando houver, com o título da lista e o endereço a compartilhar: o da URL pública quando a publicação está ligada, ou o da própria página quando está desligada. Sem compartilhamento nativo, o botão SHALL copiar esse endereço e avisar que o link foi copiado.

#### Scenario: Compartilhar no celular
- **WHEN** a pessoa toca em "Compartilhar" num aparelho com compartilhamento nativo
- **THEN** abre o compartilhamento do aparelho com o endereço a compartilhar (URL pública se ligada, senão o da página de Contratos)

#### Scenario: Compartilhar sem compartilhamento nativo
- **WHEN** a pessoa toca em "Compartilhar" num navegador sem compartilhamento nativo
- **THEN** o endereço a compartilhar é copiado e o app avisa "Link copiado"

### Requirement: Tela de Contratos protegida pelo login
A tela de Contratos SHALL seguir as mesmas regras de acesso das demais telas do app. Quem recebe o link e não tem sessão válida SHALL ser levado à tela de login.

#### Scenario: Abrir o link sem sessão válida
- **WHEN** um usuário sem sessão válida abre `/contratos`
- **THEN** o app redireciona para a tela de login

### Requirement: Layout em celular e desktop
Em telas largas (desktop ou tablet deitado), a tela de Contratos SHALL mostrar cada seção como tabela, no visual do PDF (cabeçalho da tabela em azul-escuro com texto branco, linhas alternadas). Em largura de celular (360–430px), cada contrato SHALL aparecer como um cartão com os mesmos dados e rótulos, sem rolagem horizontal. O menu inferior SHALL NOT cobrir o conteúdo.

#### Scenario: Uso em celular
- **WHEN** a tela de Contratos é aberta em 360px de largura
- **THEN** cada contrato aparece como cartão com Pasta, Imóvel, Início, Fim, Locatários e Observação legíveis, sem rolagem horizontal

#### Scenario: Uso no desktop
- **WHEN** a tela de Contratos é aberta numa tela larga
- **THEN** cada seção aparece como tabela com as colunas do PDF

### Requirement: Falha ao carregar a lista
Se os dados da lista não puderem ser carregados, a tela SHALL mostrar uma mensagem simples de que a lista não pôde ser carregada, em vez de uma tela vazia.

#### Scenario: Dados indisponíveis
- **WHEN** o arquivo de dados da lista não pode ser carregado
- **THEN** a tela mostra uma mensagem dizendo que não foi possível carregar a lista de contratos
