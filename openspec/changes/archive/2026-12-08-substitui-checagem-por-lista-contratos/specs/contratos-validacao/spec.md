## REMOVED Requirements

### Requirement: Abrir o arquivo de contratos no próprio aparelho
**Reason**: A validação campo a campo foi descontinuada. O app passa a só exibir a lista de contratos do PDF.
**Migration**: Nenhuma. A conferência, se necessária, deve ser feita fora do app. A lista fica em `/contratos` (spec `contratos-lista-page`).

### Requirement: Lista de contratos
**Reason**: Substituída pela lista que reproduz o PDF da Chaves Imobiliária.
**Migration**: Ver `contratos-lista-page`.

### Requirement: Detalhe do contrato com marcação por campo
**Reason**: A validação campo a campo foi descontinuada.
**Migration**: Nenhuma.

### Requirement: Correção obrigatória e validada pelo tipo
**Reason**: A validação campo a campo foi descontinuada.
**Migration**: Nenhuma.

### Requirement: Destaques de confiança, alertas e origem do documento
**Reason**: A validação campo a campo foi descontinuada. Os avisos relevantes aparecem na coluna Observação da lista.
**Migration**: Ver `contratos-lista-page`.

### Requirement: Marcação em lote apenas para confiança alta sem alertas
**Reason**: A validação campo a campo foi descontinuada.
**Migration**: Nenhuma.

### Requirement: Alertas gerais podem ser marcados como resolvidos
**Reason**: A validação campo a campo foi descontinuada.
**Migration**: Nenhuma.

### Requirement: Rascunho salvo no aparelho e retomado
**Reason**: A validação campo a campo foi descontinuada. Rascunhos antigos no navegador ficam sem uso.
**Migration**: Nenhuma.

### Requirement: Conclusão da validação
**Reason**: A validação campo a campo foi descontinuada.
**Migration**: Nenhuma.

### Requirement: Resumo e exportação
**Reason**: A validação campo a campo foi descontinuada.
**Migration**: Nenhuma.

### Requirement: Proteção de dados pessoais (LGPD)
**Reason**: Não há mais leitura do arquivo com CPF/RG. A lista publicada não traz CPF, RG, renda nem contatos.
**Migration**: A proteção da lista publicada (nomes e estado civil) depende do repositório privado e do login; ver o design do change `substitui-checagem-por-lista-contratos`.

### Requirement: Uso em celular e por teclado
**Reason**: A validação campo a campo foi descontinuada.
**Migration**: O layout da nova tela está em `contratos-lista-page`.
