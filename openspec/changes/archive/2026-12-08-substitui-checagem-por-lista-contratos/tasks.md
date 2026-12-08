## 1. Dados da lista

- [x] 1.1 Extrair o texto do PDF "LISTA DE CONTRATOS - 08-12-2026.pdf" (pdfplumber) e gerar `frontend/public/data/lista-contratos.json` no formato do design (empresa, título, situação, proprietário, "Como ler", 24 contratos na ordem do PDF com pasta, imóvel, início, fim, prazo, locatários com estado civil e observação); verificar conferindo lado a lado com as duas páginas do PDF
- [x] 1.2 Criar o modelo e o `ListaContratosService` (HttpClient + shareReplay, como `BoletosService`) em `frontend/src/app/features/contratos/` e um teste do arquivo de dados que confere 24 contratos (11 vigentes, 13 encerrados), pastas únicas e datas `dd/mm/aaaa`; verificar com `ng test --watch=false`

## 2. Tela de Contratos

- [x] 2.1 Criar `ContratosPage` com cabeçalho, linha de situação (totais calculados), "Como ler" e as seções "Prazo vigente (N)" e "Prazo encerrado - confirmar situação (N)", cada uma com tabela Pasta/Imóvel/Início/Fim/Locatários (estado civil em cinza)/Observação, linhas alternadas verde/amarelo e mensagem de erro quando os dados não carregam; verificar com testes de componente (contagens, linha da pasta 12JD0404, locatário sem estado civil da 15JD1401, mensagem de erro)
- [x] 2.2 Implementar o layout responsivo (tabela a partir de 720px; cartões com rótulos abaixo disso, sem rolagem horizontal) e verificar no navegador em 360px e no desktop
- [x] 2.3 Implementar o botão "Compartilhar" (compartilhamento nativo; sem ele, copiar o link e avisar "Link copiado"; cancelamento sem erro) e verificar com testes de componente para os dois caminhos

## 3. Navegação e remoção da Checagem

- [x] 3.1 Trocar o item do menu para "Contratos" (`/contratos`), registrar a rota `/contratos` (lazy, com `authGuard`) e redirecionar `checagem` e `checagem/**` para `contratos`; atualizar `app.spec.ts` (menu Boletos e Contratos, redirecionamentos, login) e verificar com `ng test --watch=false`
- [x] 3.2 Remover `frontend/src/app/features/checagem/` (código, exemplo fictício e testes), o bloco `.item__botoes` de `styles.scss` e a regra de `contratos.json` do `.gitignore`; verificar com `grep -r "checagem\|contratos-validacao\|item__botoes" frontend/src` sem resultados de código e `ng build` sem erros

## 4. Verificação e publicação

- [x] 4.1 Rodar `ng test --watch=false` e `ng build` sem erros e sem aviso de tamanho
- [x] 4.2 Verificar no navegador (preview local) a tela de Contratos contra o PDF: textos, contagens, ordem, cores, cartões em 360px, compartilhar, `/checagem` levando a `/contratos`, sem erros no console
- [x] 4.3 Rodar `./scripts/publish-site.sh` e verificar que `data/lista-contratos.json` está no `.site-manifest.txt` e que nada da Checagem antiga continua publicado
- [ ] 4.4 Antes de qualquer push: confirmar com `gh repo view --json visibility` que o repositório está `PRIVATE`; se não estiver, parar e pedir ao usuário que torne o repositório privado (e confira o deploy no Railway)
