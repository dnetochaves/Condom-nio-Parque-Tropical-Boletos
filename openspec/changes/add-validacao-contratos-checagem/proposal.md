## Why

A Chaves Imobiliária extraiu automaticamente os dados de 24 contratos de locação (de documentos Word, PDF e imagens lidas por OCR). Antes de cadastrar esses dados, a pessoa responsável precisa conferir cada informação. A aba Checagem, hoje só um aviso de "em breve", é o lugar previsto para essa conferência.

Os dados trazem informações pessoais de pessoas reais (CPF, RG, renda, telefone, e-mail). Este repositório e o site são **públicos**, e o login por token não protege de verdade. Por isso a validação precisa funcionar **sem que os dados reais entrem no repositório nem no site**.

## What Changes

- A tela de Checagem (`/checagem`) deixa de ser um espaço reservado e passa a ser a **validação de contratos**:
  - **Abrir arquivo:** a pessoa escolhe o `contratos.json` no próprio aparelho. O arquivo é lido só no navegador, sem envio para nenhum servidor, e não fica gravado no site nem no repositório.
  - **Lista de contratos:** situação do prazo, número de alertas e progresso de cada contrato, com filtros (situação, com alertas, pendentes, concluídos), busca por código ou nome e ordenação com os contratos com alertas primeiro.
  - **Detalhe do contrato:** cada campo do contrato e cada dado dos locatários pode ser marcado como **Correto**, **Incorreto** (o valor certo passa a ser obrigatório e é validado pelo tipo) ou **Não consta no documento**, com comentário opcional.
    - Destaques: selos de confiança e alertas; avisos de contrato lido por imagem, de Word não assinado e de prazo encerrado.
    - Ação em lote que marca como corretos só os campos de confiança alta sem alertas.
    - Alertas gerais podem ser marcados como resolvidos.
  - **Rascunho:** fica salvo no próprio navegador, e a pessoa retoma de onde parou. "Concluir validação" só habilita quando não há pendências.
  - **Resumo e exportação:**
    - Contagem por situação.
    - JSON no formato do `schema-validacao.json` do pacote da Chaves.
    - Planilha (CSV) com as correções.
    - Exportação por contrato e de todos os contratos juntos.
  - **Privacidade:** CPF e RG aparecem mascarados por padrão, com botão "mostrar". Nenhum dado pessoal aparece em endereços (URL) nem em logs. Um botão apaga do aparelho os rascunhos salvos.
- O quem validou (`validado_por`) **não é registrado por enquanto**. A exportação usa um valor fixo, `nao_registrado`, para atender o formato exigido.
- Só o arquivo de **exemplo fictício** (`contratos.exemplo.json` do pacote) entra no repositório, e apenas para os testes automatizados.

## Capabilities

### New Capabilities
- `contratos-validacao`: validação dos dados extraídos dos contratos de locação. Cobre abrir o arquivo localmente, a lista, o detalhe com marcação por campo, o rascunho, a conclusão, a exportação (JSON e planilha) e as regras de privacidade (LGPD).

### Modified Capabilities
- `checagem-page`: o requisito "Tela de Checagem como espaço reservado", que proíbe dados, formulários e ações, é removido. Entra no lugar um requisito dizendo que a tela de Checagem hospeda a validação de contratos. Os requisitos de login e de layout continuam iguais.

## Impact

- **Frontend:** `frontend/src/app/features/checagem/` ganha novos componentes (lista, detalhe e resumo), serviços (leitura do arquivo, estado da validação, rascunho e exportação) e as rotas `/checagem/:codigo` e `/checagem/:codigo/resumo` em `app.routes.ts`. Os testes do placeholder em `app.spec.ts` são substituídos.
- **Dados:** nenhum arquivo novo em `frontend/public/data/` nem na raiz publicada. O exemplo fictício fica só junto dos testes, fora da pasta publicada. O `.gitignore` passa a bloquear `contratos.json` por segurança.
- **Dependências:** nenhuma nova. O CSV e o download do JSON são gerados com código próprio.
- **Limitações conhecidas:**
  - O rascunho e as correções ficam no `localStorage` do aparelho usado. Não há sincronização entre aparelhos nem servidor.
  - Não há registro de quem viu ou de quem validou.
  - O botão de abrir o documento de origem mostra só o nome do arquivo, porque o navegador não consegue abrir arquivos locais pelo caminho.
