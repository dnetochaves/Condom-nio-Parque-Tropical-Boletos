## Why

Por enquanto os moradores só vão usar a tela de Boletos. As telas de Dashboard e Financeiro não serão usadas agora, mas seus botões continuam no menu, e o app ainda abre no Dashboard. Além disso, vamos começar a trabalhar com checagem de alguns dados e precisamos de um lugar no app para isso. O objetivo é ocultar o que não será usado, sem apagar nada, e reservar um botão para a checagem.

## What Changes

- O menu de navegação inferior passa a exibir **Boletos** e um botão novo, **Checagem** (ícone de check). **Dashboard** e **Financeiro** ficam ocultos do menu.
- O app passa a abrir na tela de **Boletos**: a raiz (`/`) redireciona para `/boletos`. Isso vale também para a entrada logo após o login e para endereços desconhecidos.
- A tela de Dashboard passa a ficar no endereço `/dashboard`. Ela e a tela de Financeiro (`/financeiro`) **não são removidas**: continuam funcionando, protegidas pelo login, e abrem pelo endereço direto.
- Nova tela de **Checagem** (`/checagem`), protegida pelo login, só com título e um aviso de que a checagem de dados ainda vai ser construída.
- Os itens ocultos ficam fáceis de reexibir depois, mudando um único ponto do código.
- A atualização mensal de boletos e a geração de token continuam iguais.

## Capabilities

### New Capabilities

- `app-navigation`: quais itens o menu de navegação exibe, qual tela o app abre por padrão, e como as telas ocultas do menu continuam acessíveis pelo endereço.
- `checagem-page`: a tela de Checagem, por enquanto só um espaço reservado ("em breve") para a futura checagem de dados.

### Modified Capabilities

- `dashboard-overview-page`: os requisitos "Tela de Dashboard como tela inicial do app" e "Item de Dashboard no menu de navegação" são removidos. A tela inicial e o menu passam a ser definidos em `app-navigation`. Os demais requisitos da tela (números, gráficos, layout) não mudam.

## Impact

- **Código**: `frontend/src/app/app.ts` e `app.html` (menu), `app.routes.ts` (raiz redireciona para `/boletos`, Dashboard vai para `/dashboard`, nova rota `/checagem`), novo componente em `frontend/src/app/features/checagem/`.
- **Testes**: `frontend/src/app/app.spec.ts` (o teste que espera 3 itens no menu muda; entram testes de menu, tela inicial e rotas ocultas/protegidas).
- **Specs**: a frase de Purpose da spec `dashboard-overview-page` cita a tela como "tela inicial" e precisa ser ajustada.
- **Publicação**: `scripts/publish-site.sh`, depois commit e push para o Railway reimplantar.
- **Sem impacto** em dados, scripts de extração de boletos, geração de token, nem no conteúdo das telas de Boletos, Dashboard e Financeiro.
