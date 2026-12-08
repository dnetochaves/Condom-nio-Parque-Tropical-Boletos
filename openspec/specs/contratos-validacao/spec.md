# contratos-validacao Specification

## Purpose

Permitir que a pessoa responsável confira, campo a campo, os dados extraídos automaticamente dos contratos de locação da Chaves Imobiliária, marcando cada informação como correta, incorreta (com o valor certo) ou não constante no documento, e exporte o resultado — sem que os dados pessoais reais saiam do aparelho dela.

## Requirements

### Requirement: Abrir o arquivo de contratos no próprio aparelho
A validação SHALL começar com a pessoa escolhendo um arquivo `contratos.json` do próprio aparelho, no formato do `schema-contratos.json` do pacote da Chaves. O conteúdo do arquivo SHALL ser lido apenas no navegador e SHALL NOT ser enviado a nenhum servidor nem gravado no site ou no armazenamento do navegador. Arquivos que não sejam JSON válido ou que não tenham a estrutura esperada (lista `contratos` com `codigo`, `campos` e `locatarios`) SHALL ser recusados com uma mensagem simples, sem exibir o conteúdo do arquivo.

#### Scenario: Abrir um arquivo válido
- **WHEN** a pessoa escolhe um `contratos.json` válido
- **THEN** o app mostra a lista de contratos do arquivo e nenhuma requisição de rede com o conteúdo do arquivo é feita

#### Scenario: Abrir um arquivo inválido
- **WHEN** a pessoa escolhe um arquivo que não é JSON ou que não tem a lista de contratos no formato esperado
- **THEN** o app mostra uma mensagem dizendo que o arquivo não é um arquivo de contratos válido e continua na tela de abrir arquivo

#### Scenario: Recarregar a página
- **WHEN** a pessoa recarrega a página ou abre o app de novo depois de ter carregado um arquivo
- **THEN** o app pede para abrir o arquivo de novo, e os rascunhos salvos anteriormente são retomados assim que o arquivo é aberto

### Requirement: Lista de contratos
Depois de aberto o arquivo, o app SHALL listar todos os contratos mostrando, para cada um: código, imóvel (campo `unidade`), nomes dos locatários separados por " e ", datas de início e fim, selo da situação do prazo (Vigente, Prazo encerrado ou Indeterminado), quantidade de alertas (alertas dos campos somados aos alertas gerais, em selo laranja) e progresso (itens já marcados / total de itens a validar). A lista SHALL oferecer filtros por situação do prazo, "com alertas", "pendentes" e "concluídos", e busca por código ou nome de locatário. A ordem padrão SHALL colocar primeiro os contratos com alertas e por último os contratos sem nenhum alerta e sem campos de confiança baixa.

#### Scenario: Ver a lista ordenada
- **WHEN** o arquivo aberto tem contratos com e sem alertas
- **THEN** os contratos com alertas aparecem antes, e os contratos sem alertas e sem campos de confiança baixa aparecem no fim da lista

#### Scenario: Filtrar e buscar
- **WHEN** a pessoa escolhe o filtro "pendentes" e digita parte do nome de um locatário
- **THEN** a lista mostra só os contratos ainda não concluídos cujo código ou nome de locatário contém o texto digitado

#### Scenario: Abrir um contrato
- **WHEN** a pessoa toca em um contrato da lista
- **THEN** o app abre o detalhe daquele contrato, e o endereço da página contém só o código do contrato, sem nomes nem outros dados pessoais

### Requirement: Detalhe do contrato com marcação por campo
O detalhe SHALL mostrar no cabeçalho o código, a pasta, o tipo de arquivo de origem (PDF, Word não assinado ou imagem lida por OCR) e o nome do arquivo do contrato, quando existir. O detalhe SHALL ter três blocos: (1) um item por campo do contrato, exceto `qualificacao`, com rótulo, valor, selo de confiança, fonte e alertas; (2) um cartão por locatário com nome, estado civil no contrato, data de nascimento, celular, e-mail e renda, mostrando só os dados que existem no registro, e o texto da qualificação num painel expansível; (3) a lista de alertas gerais. Cada campo, cada dado de locatário e a qualificação SHALL poder ser marcados como "Correto", "Incorreto" ou "Não consta", com comentário opcional de até 500 caracteres. O app SHALL NOT exigir cônjuge nem estado civil: contratos com um só locatário e estado civil vazio são válidos.

#### Scenario: Marcar um campo como correto
- **WHEN** a pessoa toca em "Correto" no campo "Data de fim"
- **THEN** o campo fica marcado em verde como correto e o progresso do contrato aumenta

#### Scenario: Contrato com um só locatário
- **WHEN** o contrato tem um único locatário e o estado civil dele é vazio
- **THEN** o detalhe mostra um único cartão de locatário, exibe o estado civil como "não consta" e permite validar normalmente

#### Scenario: Campo sem valor extraído
- **WHEN** um campo veio com valor vazio e situação "não consta"
- **THEN** o campo aparece como "não consta no documento", com o espaço para informar o valor já aberto

### Requirement: Correção obrigatória e validada pelo tipo
Ao marcar um item como "Incorreto", o app SHALL exigir o valor correto e SHALL validá-lo pelo tipo do campo: datas no formato dd/mm/aaaa (data existente); valores monetários com duas casas decimais (ex.: `5.200,00`); CEP no formato `00.000-000`; vencimento como dia inteiro de 1 a 31; duração em meses como número inteiro positivo. Os demais campos SHALL aceitar qualquer texto não vazio. Enquanto o valor estiver ausente ou inválido, o item SHALL ser tratado como pendente.

#### Scenario: Correção de data inválida
- **WHEN** a pessoa marca "Data de início" como incorreta e digita `31/02/2027`
- **THEN** o app mostra que a data é inválida e o item continua contando como pendente

#### Scenario: Correção de valor monetário válida
- **WHEN** a pessoa marca "Valor do aluguel" como incorreto e digita `5.200,00`
- **THEN** o item fica marcado em vermelho como incorreto, com o valor corrigido registrado

### Requirement: Destaques de confiança, alertas e origem do documento
O app SHALL mostrar o selo de confiança de cada campo (alta em verde, média em amarelo, baixa em vermelho). Campos de confiança baixa ou com alertas SHALL aparecer destacados e com os alertas visíveis sem precisar expandir. O app SHALL mostrar avisos fixos conforme o contrato: "Lido por imagem, conferir com atenção" quando o arquivo de origem for imagem lida por OCR; "Versão não assinada; confira com o PDF assinado" quando for Word não assinado; e "Prazo encerrado: confirmar se houve prorrogação ou rescisão" quando a situação do prazo for prazo encerrado. Esses avisos SHALL NOT bloquear a validação.

#### Scenario: Contrato lido por imagem com prazo encerrado
- **WHEN** a pessoa abre um contrato lido por OCR e com prazo encerrado
- **THEN** o detalhe mostra os dois avisos e todos os campos continuam podendo ser marcados

#### Scenario: Campo do corretor com alerta
- **WHEN** o campo do corretor tem o alerta de que foi inferido pelo timbre
- **THEN** o campo aparece destacado com o texto do alerta visível

### Requirement: Marcação em lote apenas para confiança alta sem alertas
O detalhe SHALL oferecer a ação "Marcar todos os campos de confiança alta como corretos". A ação SHALL marcar como corretos apenas os itens ainda pendentes que tenham confiança alta e nenhum alerta, e SHALL NOT alterar itens de confiança média, baixa ou sem confiança, itens com alertas, nem itens já marcados pela pessoa.

#### Scenario: Ação em lote
- **WHEN** o contrato tem campos pendentes de confiança alta sem alertas, um campo de confiança média e um campo de confiança alta com alerta, e a pessoa usa a ação em lote
- **THEN** só os campos de confiança alta sem alertas ficam corretos, e os outros dois continuam pendentes

### Requirement: Alertas gerais podem ser marcados como resolvidos
Cada alerta geral do contrato SHALL poder ser marcado e desmarcado como "Resolvido". Essa marca SHALL ficar salva no rascunho e SHALL NOT impedir a conclusão da validação.

#### Scenario: Resolver um alerta geral
- **WHEN** a pessoa marca um alerta geral como resolvido e reabre o contrato depois
- **THEN** o alerta continua marcado como resolvido

### Requirement: Rascunho salvo no aparelho e retomado
O app SHALL salvar automaticamente, no armazenamento do próprio navegador, as marcações, correções, comentários e alertas resolvidos de cada contrato, identificados pelo código do contrato. O botão "Salvar rascunho" SHALL estar sempre disponível e confirmar o salvamento. Ao abrir de novo o arquivo de contratos, o app SHALL retomar os rascunhos salvos. Se o valor extraído de um item mudou em relação ao que estava quando ele foi marcado, a marcação desse item SHALL voltar para pendente. O app SHALL oferecer uma ação para apagar todos os rascunhos salvos no aparelho, com confirmação.

#### Scenario: Retomar o rascunho
- **WHEN** a pessoa marca alguns campos, fecha o app e depois abre o mesmo arquivo de contratos
- **THEN** os campos marcados aparecem com as mesmas marcações, correções e comentários

#### Scenario: Apagar dados do aparelho
- **WHEN** a pessoa usa a ação de apagar os rascunhos e confirma
- **THEN** todas as marcações salvas no aparelho são apagadas e todos os contratos voltam a aparecer como pendentes

### Requirement: Conclusão da validação
O botão "Concluir validação" SHALL ficar habilitado somente quando nenhum item do contrato estiver pendente. Ao concluir, o app SHALL registrar a data e hora da conclusão, marcar o contrato como concluído na lista e mostrar o resumo do contrato. Alterar uma marcação depois de concluído SHALL fazer o contrato voltar a "em andamento" até ser concluído de novo.

#### Scenario: Tentar concluir com pendências
- **WHEN** ainda existe pelo menos um item pendente no contrato
- **THEN** o botão "Concluir validação" fica desabilitado

#### Scenario: Concluir sem pendências
- **WHEN** todos os itens estão marcados e a pessoa toca em "Concluir validação"
- **THEN** o contrato aparece como concluído na lista e o resumo é exibido

### Requirement: Resumo e exportação
O resumo do contrato SHALL mostrar a contagem de itens corretos, incorretos, que não constam e pendentes. A exportação SHALL gerar, para download no próprio aparelho: (a) um JSON que valida contra o `schema-validacao.json` do pacote, com `codigo_contrato`, `validado_por` igual a `nao_registrado` (quem validou não é registrado nesta versão), `validado_em` em data e hora com fuso, `conclusao` igual a `concluida` quando não há pendências ou `parcial` caso contrário, e um item por campo ou dado de locatário (escopo `contrato` ou `locatario`, com `locatario_nome` nos itens de locatário e `valor_corrigido` nos incorretos); e (b) uma planilha CSV com as correções (código, escopo, locatário, campo, valor extraído, valor corrigido, situação e comentário), legível no Excel com acentos. A exportação SHALL estar disponível por contrato e para todos os contratos de uma vez; na exportação de todos, o JSON SHALL ser uma lista de objetos, cada um válido contra o `schema-validacao.json`. A exportação SHALL NOT enviar nada pela rede.

#### Scenario: Exportar um contrato concluído
- **WHEN** a pessoa exporta um contrato concluído com um campo incorreto
- **THEN** o app baixa um JSON válido contra o `schema-validacao.json` com `conclusao` igual a `concluida` e o item incorreto com `valor_corrigido`, e uma planilha CSV com essa correção

#### Scenario: Exportar com pendências
- **WHEN** a pessoa exporta um contrato que ainda tem itens pendentes
- **THEN** o JSON exportado tem `conclusao` igual a `parcial` e os itens pendentes com status `pendente`

### Requirement: Proteção de dados pessoais (LGPD)
O app SHALL mostrar números de CPF e RG mascarados por padrão (ex.: `***.***.***-49`), inclusive dentro do texto da qualificação, com um botão "mostrar" para revelar e voltar a esconder. Nomes, documentos, contatos, rendas e valores dos contratos SHALL NOT aparecer em endereços (URL), no console do navegador, em logs ou em analytics. O arquivo real de contratos SHALL NOT ser incluído no repositório nem no site publicado; testes, exemplos e demonstrações SHALL usar apenas o arquivo de exemplo fictício.

#### Scenario: Qualificação mascarada
- **WHEN** a pessoa expande o painel de qualificação de um locatário
- **THEN** os números de CPF e RG aparecem mascarados até ela tocar em "mostrar"

#### Scenario: Site publicado sem dados reais
- **WHEN** o site é gerado pelo script de publicação
- **THEN** nenhum arquivo de contratos (real ou de exemplo) faz parte dos arquivos publicados

### Requirement: Uso em celular e por teclado
A validação SHALL funcionar em largura de 360px sem rolagem horizontal e no desktop, com o rodapé de ações fixo sem cobrir o conteúdo nem o menu inferior. Os botões de marcação, filtros e ações SHALL ser acessíveis por teclado e ter rótulos legíveis por leitores de tela, indicando qual opção está selecionada.

#### Scenario: Validar pelo teclado
- **WHEN** a pessoa navega pelo detalhe usando só o teclado
- **THEN** ela consegue chegar a cada botão Correto, Incorreto e Não consta, acioná-lo e perceber qual opção está selecionada

#### Scenario: Uso em celular
- **WHEN** o detalhe é aberto numa tela de 360px de largura
- **THEN** valores, botões e rodapé ficam legíveis e utilizáveis sem rolagem horizontal
