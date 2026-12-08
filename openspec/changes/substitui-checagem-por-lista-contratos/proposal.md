## Why

O que precisa ser compartilhado agora é a **lista de contratos de locação** que a Chaves Imobiliária preparou ("LISTA DE CONTRATOS - 08-12-2026.pdf"), e não mais a conferência campo a campo. Ter essa lista como uma página do app permite mandar o link em vez do PDF. Por isso a tela de Checagem (validação com arquivo local) dá lugar a uma tela "Contratos" que reproduz o PDF, só para leitura.

## What Changes

- **BREAKING:** a tela de Checagem e toda a validação de contratos saem do app:
  - o arquivo aberto no aparelho;
  - a marcação Correto / Incorreto / Não consta;
  - o rascunho;
  - a exportação JSON/CSV.

  O antigo endereço `/checagem` passa a levar para a nova tela.
- **Nova tela "Contratos"** em `/contratos`, protegida pelo login. Reproduz o conteúdo e a organização do PDF:
  - Cabeçalho "Chaves Imobiliária", título "Contratos de locação - Condomínio Parque Tropical".
  - Linha de situação (data, total, vigentes, encerrados e proprietário) e o texto "Como ler".
  - Seção "Prazo vigente (11)" e seção "Prazo encerrado - confirmar situação (13)". Cada seção tem uma tabela com Pasta, Imóvel, Início, Fim, Locatários (com o estado civil como no contrato) e Observação.
  - Somente leitura: nada é editável.
  - Botão para compartilhar o link da página.
- **Menu:** o item "Checagem" vira "Contratos".
- **Dados no site:** o conteúdo do PDF passa a ser publicado como arquivo de dados do site (`data/lista-contratos.json`). Ele contém nomes e estado civil reais de locatários.
- **Repositório privado:** por isso, o repositório do GitHub **deve se tornar privado antes** de qualquer push com esses dados. O Railway continua publicando normalmente.
- **Limpeza do código e dos testes da validação:**
  - sai o código da validação (serviços, telas, exemplo fictício e testes);
  - sai o bloqueio de `contratos.json` no `.gitignore`;
  - sai o ajuste global de estilo dos botões de validação.

## Capabilities

### New Capabilities
- `contratos-lista-page`: tela "Contratos". Cobre a reprodução da lista do PDF (cabeçalho, resumo, "Como ler", seções e tabelas), o uso somente leitura, o compartilhamento do link, o acesso pelo login e o layout em celular e desktop.

### Modified Capabilities
- `app-navigation`: o menu passa a exibir "Boletos" e "Contratos" (em vez de "Checagem"). O endereço `/checagem` leva para `/contratos`.
- `checagem-page`: capability **retirada**. Todos os requisitos são removidos, porque a tela deixa de existir.
- `contratos-validacao`: capability **retirada**. Todos os requisitos são removidos, porque a validação campo a campo deixa de existir.

## Impact

- **Frontend:**
  - Remove `frontend/src/app/features/checagem/`.
  - Cria `frontend/src/app/features/contratos/`.
  - Atualiza `app.ts` (menu), `app.routes.ts` (rotas e redirecionamento) e `app.spec.ts`.
  - Remove o bloco da Checagem em `styles.scss`.
- **Dados:** novo `frontend/public/data/lista-contratos.json`, transcrito do PDF de 08/12/2026, publicado pelo `./scripts/publish-site.sh` em `data/`.
- **Privacidade (LGPD):**
  - O arquivo publicado fica acessível a quem tiver o link do site, porque o login por token não protege o arquivo de dados.
  - Os dados também ficam no histórico do repositório. Com o repositório privado, deixam de ficar expostos no GitHub.
  - A visibilidade do repositório é um pré-requisito do push e precisa ser conferida antes dele.
- **Dependências:** nenhuma nova.
