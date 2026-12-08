## 1. Base e proteção dos dados

- [x] 1.1 Adicionar `contratos.json` e `**/contratos.json` ao `.gitignore` e verificar com `git check-ignore -v frontend/public/data/contratos.json` que o arquivo real seria ignorado
- [x] 1.2 Copiar o `contratos.exemplo.json` fictício do pacote para `frontend/src/app/features/checagem/testing/` e verificar que ele não aparece em `frontend/public/` nem no build (`ls dist` após `ng build`)
- [x] 1.3 Criar os tipos TypeScript do formato de entrada (contrato, campo, pessoa) e de saída (validação, item) em `features/checagem/` e verificar que compilam (`ng build`)

## 2. Lógica pura (com testes unitários)

- [x] 2.1 Implementar a leitura e validação estrutural do arquivo (JSON inválido, sem `contratos`, contrato sem `codigo`/`campos`/`locatarios`) com mensagens fixas sem conteúdo do arquivo, e verificar com testes usando o exemplo fictício e arquivos quebrados
- [x] 2.2 Implementar a montagem dos itens validáveis (13 campos + dados existentes de cada locatário, aceitando 1 locatário e estado civil nulo), progresso e estado do contrato, e verificar com testes
- [x] 2.3 Implementar os validadores de correção por tipo (data dd/mm/aaaa existente, dinheiro `0.000,00`, CEP `00.000-000`, dia 1–31, inteiro positivo, texto) e verificar com testes de casos válidos e inválidos (incl. `31/02/2027`)
- [x] 2.4 Implementar a ordenação padrão (com alertas primeiro; sem alertas e sem confiança baixa no fim), filtros e busca por código/nome, e verificar com testes
- [x] 2.5 Implementar a marcação em lote (só pendentes de confiança alta e sem alertas) e verificar com teste que média, baixa, nula, com alerta e já marcados não mudam
- [x] 2.6 Implementar `mascararDocumentos` (CPF e RG) e verificar com testes que nenhum número completo de CPF/RG do exemplo aparece no texto mascarado
- [x] 2.7 Implementar o rascunho no `localStorage` (salvar, retomar, impressão digital por item que volta a pendente quando o valor muda, apagar todos) e verificar com testes
- [x] 2.8 Implementar a exportação JSON (`validado_por: "nao_registrado"`, `validado_em` com fuso, `conclusao` concluida/parcial, itens contrato/locatario) e CSV (`;`, BOM, escape), por contrato e consolidada, e verificar com testes que o JSON do exemplo atende às regras do `schema-validacao.json` (campos obrigatórios, enums, `valor_corrigido` em incorretos, `locatario_nome` em itens de locatário, comentário ≤ 500)

## 3. Telas

- [x] 3.1 Transformar `checagem-page` em: abrir arquivo (explicação curta, botão, mensagem de erro, ação "Apagar dados deste aparelho" com confirmação) e lista de contratos (selos, alertas, progresso, filtros, busca), e verificar com testes de componente usando o exemplo fictício
- [x] 3.2 Criar a tela de detalhe `/checagem/:codigo` com cabeçalho, avisos (OCR, Word não assinado, prazo encerrado), bloco de campos, cartões de locatário com qualificação mascarada e botão "mostrar", alertas gerais com "Resolvido" e rodapé fixo (lote, salvar rascunho, concluir), e verificar com testes de componente (marcar, corrigir, concluir habilitado só sem pendências)
- [x] 3.3 Criar a tela de resumo `/checagem/:codigo/resumo` com contagens e botões de exportar JSON e planilha, e a exportação consolidada na lista, e verificar com teste que o download é disparado sem requisição de rede
- [x] 3.4 Registrar as rotas novas com `authGuard` e redirecionamento para `/checagem` quando não há arquivo carregado, atualizar `app.spec.ts` (remover testes do placeholder "em breve", cobrir as novas rotas e o login) e verificar com `npm --prefix frontend test -- --watch=false`

## 4. Verificação final

- [x] 4.1 Rodar a suíte completa e o build (`ng test --watch=false` e `ng build`) sem erros
- [x] 4.2 Verificar no navegador (preview local, com o exemplo fictício) o fluxo completo: abrir arquivo, lista, filtros, detalhe, marcação, lote, rascunho após recarregar, concluir, exportar; em 360px e por teclado; sem dados pessoais na URL nem no console e sem requisições de rede com o conteúdo
- [x] 4.3 Rodar `./scripts/publish-site.sh` e verificar (`grep -r` nos arquivos publicados e `.site-manifest.txt`) que nenhum arquivo de contratos, real ou de exemplo, foi publicado
