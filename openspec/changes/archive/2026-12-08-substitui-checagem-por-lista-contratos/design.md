## Context

O motivo da mudança está em proposal.md. O que vale para o design:

- **Estado atual:** a aba Checagem (`features/checagem/`) faz a validação campo a campo a partir de um arquivo aberto no aparelho. As rotas `/checagem`, `/checagem/:codigo` e `/checagem/:codigo/resumo` são carregadas sob demanda (lazy). Há um bloco de estilo global em `styles.scss` para os botões de validação.
- **Publicação dos dados:** o site é estático. `scripts/publish-site.sh` publica tudo o que está em `frontend/public/` na raiz do repositório, e o Railway serve esse conteúdo. As telas existentes carregam dados com `HttpClient.get('data/<arquivo>.json')` mais `shareReplay(1)`, como faz o `BoletosService`.
- **Origem do conteúdo:** o PDF "LISTA DE CONTRATOS - 08-12-2026.pdf", com 2 páginas e 24 contratos (11 vigentes e 13 encerrados). Ele traz nomes e estado civil de locatários, mas não traz CPF, RG, renda nem contatos.
- **Privacidade:** o repositório no GitHub está **público** hoje, e o login por token não protege os arquivos em `data/`. O usuário decidiu publicar a lista e tornar o repositório privado.

## Goals / Non-Goals

**Goals:**
- Uma tela fiel ao PDF, só para leitura e fácil de compartilhar por link.
- Retirar por completo o código e os testes da validação de contratos.
- Garantir que nenhum push com os nomes aconteça enquanto o repositório estiver público.

**Non-Goals:**
- Edição de observações ou de dados pela tela.
- Gerar a lista automaticamente a partir do `contratos.json`. As observações do PDF foram escritas à mão e não existem nesse arquivo.
- Proteger o arquivo de dados com autenticação real (servidor). Isso continua fora do escopo do app estático.
- Impressão ou exportação em PDF pela tela. O PDF original já existe.

## Decisions

**1. Dados em `frontend/public/data/lista-contratos.json`, transcritos do PDF.**

O formato segue o PDF, sem campos a mais:

```json
{
  "empresa": "Chaves Imobiliária",
  "titulo": "Contratos de locação - Condomínio Parque Tropical",
  "situacaoEm": "08/12/2026",
  "proprietario": "…",
  "comoLer": "Como ler: …",
  "contratos": [
    {
      "pasta": "02FL1103", "imovel": "1103 Flores", "inicio": "12/06/2025", "fim": "12/12/2027",
      "prazo": "vigente",
      "locatarios": [{ "nome": "…", "estadoCivil": "casado" }],
      "observacao": ""
    }
  ]
}
```

- `prazo` vale `vigente` ou `encerrado`.
- `estadoCivil` pode ser `null`.
- A ordem do array é a ordem do PDF.
- Os totais da linha de situação e dos títulos das seções são **calculados** na tela, não gravados no arquivo.
- Alternativas descartadas:
  - embutir os dados no código TypeScript: mistura dados com código e dificulta atualizar;
  - gerar a lista do `contratos.json`: as observações não estão lá.

**2. A transcrição é feita uma vez, por mim, e conferida contra o PDF.**
- O PDF tem camada de texto. A transcrição será extraída com `pdfplumber` e revisada.
- Um teste do arquivo de dados confere: 24 contratos, 11 vigentes e 13 encerrados, pastas únicas e datas no formato `dd/mm/aaaa`.
- Não haverá script recorrente, porque a lista é um documento pontual. Se vier uma nova versão do PDF, basta pedir de novo.

**3. A tela fica em `features/contratos/`.** São três arquivos:
- `ListaContratosService` (`HttpClient` mais `shareReplay(1)`, como `BoletosService`);
- o modelo;
- `ContratosPage`.

A tela é carregada sob demanda (lazy), como a Checagem era. Ela agrupa os contratos por `prazo` e mantém a ordem original.

**4. Layout:**
- **A partir de 720px:** uma `<table>` HTML semântica no visual do PDF. O cabeçalho da tabela é azul-escuro (`#14365c`, próximo do PDF) com texto branco, e as linhas alternam verde-claro (vigente) ou amarelo-claro (encerrado).
- **Abaixo de 720px:** cada linha vira um cartão, usando a mesma marcação da tabela com CSS de "tabela responsiva". O cabeçalho da tabela é escondido, e cada célula mostra o rótulo da coluna por `data-rotulo` e `::before`.
- Assim existe uma única fonte de marcação, o que é acessível e simples de testar.
- O estado civil aparece em cinza depois do nome, entre parênteses, como no PDF.
- O cabeçalho da página segue o padrão das outras telas (toolbar primária). Logo abaixo, como no PDF, vêm "Chaves Imobiliária", o título, a linha de situação e o "Como ler".

**5. Compartilhar:**
- O botão chama `navigator.share({ title, url })` quando a função existe.
- Sem ela, usa `navigator.clipboard.writeText(url)` e mostra o `MatSnackBar` "Link copiado".
- Se a pessoa cancelar o compartilhamento nativo, nada acontece e nenhum erro aparece.
- Quem recebe o link precisa do token de acesso para entrar, como no restante do app.

**6. Rotas e menu:**
- `/contratos` com `authGuard`.
- `checagem` e `checagem/**` com `redirectTo: 'contratos'`.
- No menu, o item passa a `{ rota: '/contratos', icone: 'description', rotulo: 'Contratos' }`.

**7. Remoção:**
- Apagar `features/checagem/` inteira, incluindo o exemplo fictício e os testes.
- Apagar o bloco `.item__botoes` de `styles.scss`.
- Apagar a regra de `contratos.json` do `.gitignore`. O arquivo real deixa de ser usado pelo app. Mesmo assim, a pessoa não deve copiá-lo para o repositório.

**8. Portão de privacidade antes do push.** Antes de qualquer push, conferir `gh repo view --json visibility`. Se não estiver `PRIVATE`, parar e pedir ao usuário para tornar o repositório privado. Essa troca é configuração do GitHub e quem faz é o usuário. Ela vale para o commit que adiciona `lista-contratos.json` e para todos os seguintes.

## Risks / Trade-offs

- **Nomes publicados no site:** o arquivo `data/lista-contratos.json` fica acessível a quem tiver o endereço do site, mesmo sem token, porque o login é só no cliente. Com o repositório privado, os nomes deixam de estar no GitHub, mas continuam no site. Esse é o risco aceito pelo usuário. Mitigações:
  - a lista não traz CPF, RG, renda nem contatos;
  - o arquivo não é linkado fora do app.
- **Push acidental com o repositório público** expõe os nomes no histórico do Git, o que é difícil de desfazer. Mitigação: o portão da decisão 8 é uma tarefa obrigatória antes do push.
- **Railway com repositório privado:** se a integração do Railway com o GitHub perder acesso ao tornar o repositório privado, o deploy para. Mitigação: conferir no Railway, depois da troca, se o deploy continua (o app do Railway no GitHub precisa ter acesso ao repositório).
- **Transcrição com erro de digitação** faria a lista divergir do PDF. Mitigação: extração do texto do PDF (não digitação), teste de contagens e conferência visual lado a lado com o PDF.
- **Rascunhos antigos da validação no `localStorage`** de quem usou a Checagem ficam órfãos. São inofensivos e não são lidos por mais ninguém. Mitigação opcional: a pessoa pode limpar os dados do site no navegador.

## Migration Plan

1. O usuário torna o repositório privado no GitHub e confere o deploy no Railway.
2. Implementar, testar e publicar com `./scripts/publish-site.sh`.
3. Commit e push, só depois de conferida a visibilidade `PRIVATE`.

Rollback: reverter o commit e republicar. O repositório pode continuar privado.
