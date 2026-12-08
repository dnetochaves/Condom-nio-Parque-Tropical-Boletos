## Context

Para o porquê, veja proposal.md.

**Estado atual**
- Angular standalone (signals, `@if`/`@for`) com Angular Material. Testes em Vitest (`ng test --watch=false`).
- O site é estático: `scripts/publish-site.sh` gera o build e copia para a raiz do repositório, e o Railway publica.
- Tudo em `frontend/public/` vira arquivo público.
- A rota `/checagem` existe, está protegida pelo `authGuard` e mostra um placeholder.

**Entrada de referência:** o pacote da Chaves, com estes arquivos:
- `ESPECIFICACAO.md`;
- `schema-contratos.json` (entrada);
- `schema-validacao.json` (saída);
- `contratos.exemplo.json` (fictício).

**Restrição central.** O repositório e o site são públicos, e o "login" é só um token no cliente. Por isso:
- dados reais nunca podem estar no build;
- dados reais não podem ser buscados por HTTP.

O usuário escolheu abrir o arquivo no próprio aparelho, e o campo `validado_por` não será registrado por enquanto.

**Formato real dos dados** (analisado sem expor conteúdo):
- 24 contratos, códigos internos no formato `99AA9999`.
- 13 campos por contrato.
- 1 ou 2 locatários.
- 28 campos vazios.
- `valor` pode ser string, número ou null.
- Os locatários têm chaves extras (`celular_confianca`, `email_confianca`) que o schema permite.

## Goals / Non-Goals

**Goals:**
- Validar os 24 contratos campo a campo, no celular e no desktop, sem backend.
- Exportar um JSON que passe no `schema-validacao.json` e uma planilha CSV de correções.
- Não deixar dados pessoais saírem do aparelho, nem ficarem na URL, no console ou no build.

**Non-Goals:**
- **API e servidor:** não há API nem servidor, nem sincronização entre aparelhos ou pessoas. As rotas da seção 7 da especificação ficam para uma versão com backend.
- **Identidade e auditoria:** não registramos quem validou (`validado_por`), quem viu os dados, nem o histórico de alterações (regra R6, parte de "histórico" e "registro de acesso"). Sem identidade real não há como fazer isso direito.
- **Documento de origem:** não abrimos o documento de origem. Mostramos só o nome do arquivo.
- **Proprietário:** não validamos os dados do proprietário (escopo `proprietario` do schema). Eles não aparecem nas telas da especificação, e a divergência de CPF continua como dúvida em aberto da Chaves.
- **Demonstração:** não há modo "carregar exemplo" no site publicado. O exemplo fica só nos testes.

## Decisions

**1. Leitura local com `<input type="file">` e `File.text()`, com dados só em memória.**
- Um `ContratosArquivoService` faz duas coisas:
  - interpreta o arquivo e valida a estrutura mínima com um validador manual pequeno (sem AJV, para evitar uma dependência nova);
  - guarda o resultado num `signal`.
- O conteúdo não vai para `localStorage`/IndexedDB. Assim os dados pessoais crus não persistem no aparelho.
- Custo: depois de recarregar a página, é preciso abrir o arquivo de novo.
- Alternativas descartadas:
  - persistir o arquivo no IndexedDB (mais cômodo, mas deixa dados pessoais gravados);
  - servir o arquivo como asset (público).

**2. Rotas:**
- `/checagem`: abrir o arquivo, ou a lista;
- `/checagem/:codigo`: detalhe;
- `/checagem/:codigo/resumo`: resumo.

Todas usam `authGuard`. O código do contrato é um identificador interno, não um dado pessoal, então pode ir na URL. Se a rota de detalhe ou de resumo abrir sem arquivo carregado (por exemplo, depois de recarregar), ela redireciona para `/checagem`. Alternativa descartada: guardar o estado na página sem rotas. Perderíamos o "voltar" do navegador e links diretos dentro da sessão.

**3. Modelo de validação: itens com chave estável.**
- Cada item a validar tem uma chave:
  - `contrato:<campo>` para os 13 campos, incluindo `qualificacao`;
  - `locatario:<índice>:<campo>` para os dados de locatário.
- Dados de locatário validáveis: `nome`, `estado_civil_contrato` (inclusive quando é null), `data_nascimento`, `celular`, `email` e `renda_mensal`. Cada um só aparece quando a chave existe no registro.
- O progresso é itens marcados (não pendentes e com correção válida) sobre o total de itens. Isso dá mais que 13 quando há locatários. O "8/13" da especificação é só ilustrativo.
- Um `ValidacaoService` com signals deriva o estado de cada contrato: pendentes, em andamento ou concluído.

**4. Rascunho no `localStorage`, por contrato.**
- Chave: `checagem-contratos:v1:<codigo>`.
- Conteúdo de cada item: status, valor corrigido, comentário e uma impressão digital do valor extraído (hash curto não reversível, FNV-1a, em vez do valor em si). Também guarda os alertas gerais resolvidos, `concluido_em` e `atualizado_em`.
- **Salvamento:** é automático a cada mudança. O botão "Salvar rascunho" grava na hora e mostra um aviso de confirmação.
- **Reabertura:** ao abrir o arquivo de novo, se a impressão digital de um item não bate, o item volta para pendente e o contrato mostra um aviso.
- **Apagar dados do aparelho:** remove todas as chaves `checagem-contratos:*`.
- **Riscos:** correções e comentários podem conter dados pessoais. Isso é aceitável porque ficam no aparelho do próprio validador, e há o botão de apagar. Veja Riscos.

**5. Validação da correção por tipo**, mapeada a partir da chave `campo`, em funções puras testáveis:

| Tipo | Campos | Regra |
|---|---|---|
| data | `inicio`, `fim`, `data_nascimento` | `dd/mm/aaaa` e data existente |
| dinheiro | `aluguel`, `condominio`, `iptu`, `renda_mensal` | `^\d{1,3}(\.\d{3})*,\d{2}$` |
| cep | `cep` | `^\d{2}\.\d{3}-\d{3}$` |
| dia | `vencimento` | inteiro de 1 a 31 |
| inteiro positivo | `duracao_meses` | inteiro maior que 0 |
| texto | demais | não vazio após trim |

**6. Exportação gerada no cliente.**
- Um `ExportacaoService` monta os objetos `schema-validacao`:
  - `validado_por: "nao_registrado"`;
  - `validado_em`: ISO 8601 com o offset local, por exemplo `-03:00`. Usa `concluido_em` quando o contrato está concluído; senão, o momento da exportação.
  - itens na ordem da tela, sem a chave `valor_corrigido` quando não for incorreto, e com `comentario` só quando preenchido.
- **Download:** `Blob` mais `URL.createObjectURL` e um `<a download>`.
- **Nomes dos arquivos:**
  - por contrato: `validacao-<codigo>.json` e `correcoes-<codigo>.csv`;
  - todos de uma vez: `validacoes.json` (uma lista) e `correcoes.csv`.
- **CSV:** separador `;` (Excel em pt-BR), BOM UTF-8 para os acentos e aspas escapadas. Inclui todos os itens incorretos e não constantes, mais os itens com comentário.
- **Teste:** um teste valida o JSON gerado a partir do exemplo fictício contra as regras do schema. São checagens escritas à mão das regras exigidas, porque não queremos adicionar AJV.

**7. Máscara de CPF e RG** com uma função pura `mascararDocumentos(texto)`:
- CPF: `\d{3}\.?\d{3}\.?\d{3}-?\d{2}` vira `***.***.***-NN`.
- RG: sequências numéricas que vêm depois de "RG", "R.G.", "identidade" ou "C.I." viram asteriscos, mantendo os 2 últimos caracteres.

O painel de qualificação mostra o texto mascarado. O botão "mostrar" ou "ocultar" alterna o texto original só naquele painel. Nenhum `console.*` recebe dados de contrato. Os erros de leitura usam mensagens fixas.

**8. Componentes** em `features/checagem/`:
- `checagem-page`, que vira o container (abrir arquivo ou lista);
- `contrato-detalhe-page`;
- `contrato-resumo-page`;
- `item-validacao` (linha com os três botões, um `mat-button-toggle-group` acessível por teclado, e os campos de correção e comentário);
- `locatario-card`.

O cabeçalho segue o padrão das outras telas. O rodapé fixo fica acima do menu inferior, com `padding-bottom` no conteúdo.

**9. Proteção contra commit do arquivo real.**
- O `.gitignore` ganha `contratos.json` e `**/contratos.json`.
- O exemplo fica em `frontend/src/app/features/checagem/testing/contratos.exemplo.json`, que é importado só pelos `*.spec.ts`. Por isso não entra no build nem em `public/`.

## Risks / Trade-offs

- **Dados pessoais no `localStorage`** (correções e comentários) num aparelho compartilhado → botão "Apagar dados deste aparelho", aviso na tela inicial da Checagem e nenhum dado cru do arquivo persistido.
- **Uso em dois aparelhos ou por duas pessoas** gera rascunhos separados e sem sincronização → documentar que o trabalho deve ser feito num único aparelho, ou consolidar as exportações. A solução definitiva é a API (fora do escopo).
- **`validado_por` fixo** em `nao_registrado` não identifica quem validou → é uma decisão do usuário, registrada aqui. Pode ser trocado depois por um campo de nome ou pelo login, sem mudar o formato.
- **A máscara de RG por heurística** pode deixar escapar formatos incomuns → os testes cobrem os formatos do exemplo, e a qualificação fica sempre num painel recolhido por padrão.
- **Arquivo real reextraído com valores diferentes** → a impressão digital por item reabre só os itens alterados.
- **Login por token não é segurança real** → nenhum dado real fica no site. A tela só funciona com o arquivo que o próprio validador possui.

## Migration Plan

- É só uma mudança de frontend, publicada pelo fluxo normal (`./scripts/publish-site.sh` e o push).
- Não há migração de dados.
- Rollback: reverter o commit e republicar. Os rascunhos no `localStorage` ficam inertes.

## Open Questions

- Os rótulos de exibição dos dados de locatário (ex.: "Estado civil no contrato", "Renda mensal") ficam definidos na implementação, porque o arquivo não traz rótulos para eles.
