# Condomínio Parque Tropical - Boletos

## Site publicado

O link publicado (deploy no Railway) é um pequeno servidor Node (`server/`, sem dependências; `npm start` na raiz) que serve o build de produção do app [Angular](https://angular.dev/) com [Angular Material](https://material.angular.dev/) que fica em `frontend/`. Os arquivos na raiz do repositório (`index.html`, os bundles `main-*.js`/`styles-*.css`, `favicon.ico` e `data/*.json`) são gerados por esse build — não são editados manualmente, e não devem ser editados diretamente: qualquer mudança deve ser feita em `frontend/` e republicada (ver "Publicando uma atualização" abaixo).

O app fica atrás de uma tela de login por token (ver "Acesso por token" abaixo). O servidor só entrega os arquivos listados em `.site-manifest.txt` e só entrega `data/boletos.json`, `data/extrato-financeiro.json` e `data/lista-contratos.json` a quem envia o token. A lista de Contratos também tem uma URL pública (`/publico/contratos`) que quem tem o token liga e desliga na tela de Contratos; o estado fica no volume do Railway (`STATE_DIR`, padrão `estado-local/`).

O `.site-manifest.txt` na raiz lista os arquivos gerados pela última publicação; ele existe só para o script de publicação saber o que limpar antes de copiar o próximo build, e é atualizado automaticamente a cada publicação.

## Estrutura do app: `frontend/`

O app Angular usa componentes standalone e Angular Material (tema, tipografia e ícones já configurados). A tela de boletos (`frontend/src/app/features/boletos/`) mostra cabeçalho, resumo, busca por unidade, listagem e cópia da linha digitável, com layout mobile-first (pensada primeiro para celular, com sensação de aplicativo).

Os dados exibidos vêm de `frontend/public/data/boletos.json`.

### Pré-requisitos

- Node.js 20.19+ / 22.12+ (recomendado: a versão LTS mais recente disponível)
- npm (instalado junto com o Node.js)

### Rodando localmente (modo desenvolvimento)

```bash
cd frontend
npm install
npm start
```

A aplicação fica disponível em `http://localhost:4200`.

### Build de produção

```bash
cd frontend
npm run build
```

Os artefatos são gerados em `frontend/dist/`.

## Acesso por token

As telas do app (`/`, `/boletos`, `/financeiro`) exigem um token de acesso — sem ele, o app redireciona para `/login`. O mesmo token é enviado manualmente (ex. WhatsApp) para quem deve ter acesso, e vale por 2 dias a partir de quando foi gerado.

**Gerar um novo token** (abre uma nova janela de acesso de 2 dias e invalida o token anterior, mesmo que ele ainda não tivesse expirado):

```bash
python3 scripts/gerar_token_acesso.py
```

O script grava em `frontend/public/data/acesso.json` apenas o resumo SHA-256 do token (`tokenHash`) e as datas de geração e expiração, e mostra o token em texto **uma única vez, no terminal** — anote na hora, ele não fica salvo em nenhum arquivo (o `token-acesso.txt` antigo saiu do repositório e está no `.gitignore`). Depois de gerar, é preciso publicar (`./scripts/publish-site.sh` + commit/push) para o token novo valer no site publicado — o script já lembra disso ao final.

O servidor confere o token (`Authorization: Bearer <token>`) comparando o SHA-256 com `tokenHash` e checando `expiraEm`; o navegador faz a mesma conferência no login. Como o repositório e o site só guardam o resumo, quem lê o repositório não consegue o token. **Limite que continua:** os arquivos de dados versionados (`data/*.json`, `frontend/public/data/*.json`) ficam legíveis no GitHub enquanto o repositório for público; a proteção vale para o site.

### Servidor local e testes do servidor

```bash
npm start      # servidor na porta 3000 (PORT) servindo a raiz do repositório
npm test       # testes do servidor (node --test)
```

No Railway, o serviço usa um volume montado em `/estado` e a variável `STATE_DIR=/estado`; sem volume, a publicação de Contratos volta a ficar desligada a cada deploy. Para desenvolver o front com a API, rode `npm start` na raiz e `npm start` em `frontend/` (o `ng serve` encaminha `/api` para a porta 3000).

## Publicando uma atualização

Depois de atualizar os dados (`frontend/public/data/boletos.json`, normalmente via skill `atualizar-boletos-mensais`) ou o código do app, rode na raiz do repositório:

```bash
./scripts/publish-site.sh
```

Esse script builda o app Angular e copia o resultado para a raiz do repositório, substituindo a publicação anterior (usando `.site-manifest.txt` para limpar os arquivos do build anterior sem afetar o resto do repositório). Depois de rodar, revise as mudanças (`git status`/`git diff`) e faça commit + push na branch usada pelo Railway (`main`) para que a atualização chegue ao site no ar — confira o link publicado depois do deploy para garantir que tudo carregou corretamente.
