## Context

O menu inferior fica em `frontend/src/app/app.html`, dentro de um `@if (!emLogin())`. As rotas estão em `app.routes.ts`: `''` aponta para o Dashboard e `**` redireciona para `''`; todas as telas, exceto o login, usam `authGuard`. Depois de um login válido, `login-page.ts` navega para `/`. Ver `proposal.md` para a motivação.

## Goals / Non-Goals

**Goals:**
- Menu com Boletos e Checagem; Dashboard e Financeiro ocultos, reexibíveis mudando um único ponto do código.
- App abre em Boletos sem mexer no fluxo de login.
- Tela de Checagem mínima, pronta para receber a funcionalidade depois.

**Non-Goals:**
- Remover rotas, componentes ou dados de Dashboard e Financeiro.
- Construir qualquer lógica de checagem de dados (fica para uma mudança futura).
- Feature flag em tempo de execução.

## Decisions

### Itens do menu descritos em uma lista no componente, com um campo `visivel`
Os itens passam a ser uma lista constante em `app.ts` (rota, ícone, rótulo, `visivel`), e o template gera os links com `@for` sobre os visíveis. Boletos e Checagem com `visivel: true`; Dashboard e Financeiro com `visivel: false`.

- **Por quê**: reexibir um item vira trocar `false` por `true`, com rótulo e ícone já prontos, e um comentário junto da lista explica o motivo.
- **Alternativas rejeitadas**: comentar os `<a>` no HTML (fica desatualizado e esconde a intenção); esconder com CSS (os links continuariam no DOM e acessíveis por teclado/leitor de tela); flag lida de JSON publicado (o site já é republicado a cada mudança, não compensa).

### Raiz redireciona para `/boletos`, Dashboard vai para `/dashboard`
`{ path: '', redirectTo: 'boletos', pathMatch: 'full' }`, Dashboard em `/dashboard`, e o curinga `**` passa a redirecionar direto para `boletos`.

- **Por quê**: o login já navega para `/`, então não precisa mudar, e o item "Boletos" do menu fica ativo assim que o app abre (a URL vira `/boletos`). O curinga precisa apontar direto para `boletos` porque o router do Angular não encadeia redirecionamentos: `**` → `''` pararia em `/` sem exibir tela nenhuma (descoberto pelo teste durante a implementação).
- **Alternativa rejeitada**: colocar o componente de Boletos direto em `''`. Teria duas URLs para a mesma tela, e o destaque do item "Boletos" no menu (`routerLinkActive` com `/boletos`) não acenderia na raiz.

### Tela de Checagem como componente independente em `features/checagem/`
Um componente standalone sem serviço nem dados, com o mesmo cabeçalho (`mat-toolbar` com a cor primária) da tela de Boletos e um aviso de "em breve" no corpo. Rota `/checagem` com `authGuard`. Ícone do menu: `check_circle` (Material Icons).

- **Por quê**: segue a organização por feature que o projeto já usa, e a futura checagem de dados entra nesse mesmo componente sem mexer no menu nem nas rotas.

## Risks / Trade-offs

- [Links ou favoritos antigos apontando para a raiz esperando o Dashboard] → Passam a abrir Boletos; o Dashboard segue em `/dashboard`. Aceito, já que o Dashboard não será usado agora.
- [Quem tiver `/financeiro` ou `/dashboard` salvo ainda chega às telas] → Esperado (as telas não foram desativadas) e coberto na spec.
- [Teste existente espera 3 itens no menu] → Atualizado na mesma mudança; entram testes de menu, tela inicial e rotas ocultas/protegidas.

## Migration Plan

Sem migração de dados. Publicação normal: `./scripts/publish-site.sh`, commit e push; o Railway reimplanta. Para reverter, reverter o commit e republicar; para só reexibir um item, trocar `visivel` para `true` e republicar.
