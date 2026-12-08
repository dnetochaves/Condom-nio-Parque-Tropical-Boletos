## 1. Rotas e tela de Checagem

- [x] 1.1 Criar o componente da tela de Checagem em `frontend/src/app/features/checagem/` (cabeçalho no mesmo estilo da tela de Boletos com o título "Checagem", e um aviso curto de que a checagem de dados ainda vai ser construída, sem dados nem ações). Verificar que o projeto compila (`npm run build` em `frontend/`).
- [x] 1.2 Em `frontend/src/app/app.routes.ts`: raiz `''` redireciona para `boletos` (`pathMatch: 'full'`), Dashboard passa para `dashboard`, nova rota `checagem` para a tela de Checagem, todas (exceto login) com `authGuard`, e `**` redirecionando direto para `boletos` (o router não encadeia redirects). Verificar com o build compilando.

## 2. Menu de navegação

- [x] 2.1 Em `frontend/src/app/app.ts`, declarar a lista de itens do menu (rota, ícone, rótulo, `visivel`): Boletos e Checagem (ícone `check_circle`) visíveis, nesta ordem; Dashboard (`/dashboard`) e Financeiro com `visivel: false`, com comentário explicando que estão ocultos por enquanto e como reexibir; expor ao template só os itens visíveis. Verificar com o build compilando.
- [x] 2.2 Em `frontend/src/app/app.html`, gerar os links do menu com `@for` sobre os itens visíveis, mantendo `routerLink`, `routerLinkActive`, ícone e rótulo, e o menu oculto na tela de login. Verificar com o build compilando.

## 3. Testes

- [x] 3.1 Em `frontend/src/app/app.spec.ts`, substituir o teste que espera 3 itens por um que espera exatamente "Boletos" e "Checagem" no menu, nessa ordem, sem "Dashboard" nem "Financeiro". Verificar com a suíte de testes do frontend passando.
- [x] 3.2 Acrescentar testes: com sessão válida, a raiz e um endereço desconhecido levam a `/boletos`, e `/dashboard`, `/financeiro` e `/checagem` abrem (a URL se mantém); sem sessão, `/dashboard`, `/financeiro` e `/checagem` redirecionam para `/login`; a tela de Checagem exibe o título "Checagem". Verificar com a suíte passando.

## 4. Spec e publicação

- [x] 4.1 Ajustar a frase de Purpose de `openspec/specs/dashboard-overview-page/spec.md` para não chamar o Dashboard de tela inicial, e verificar com `openspec validate --strict` passando para o change.
- [x] 4.2 Rodar `./scripts/publish-site.sh` e verificar que o build termina sem erros e os arquivos publicados na raiz foram atualizados.
- [x] 4.3 Abrir o site publicado localmente, logar com o token atual e verificar: o app abre em Boletos, o menu mostra só "Boletos" e "Checagem", a Checagem exibe o aviso, `/dashboard` e `/financeiro` abertos pelo endereço ainda exibem as telas, e não há erros no console.
- [x] 4.4 Pedir confirmação ao usuário antes de fazer commit e push; depois do push, lembrar de conferir o site publicado após o Railway reimplantar.
