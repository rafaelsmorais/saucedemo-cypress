# Projeto Final QA — SauceDemo

Testes end-to-end de **login, carrinho e checkout** do [SauceDemo — Swag Labs](https://www.saucedemo.com/), utilizando **Cypress 16.5.0**, JavaScript e Mocha nativo (`describe`, `it` e `beforeEach`).

## Objetivo

Validar o fluxo de compra de uma loja virtual, desde a autenticação até a confirmação do pedido simulado. A aplicação é disponibilizada pela Sauce Labs para prática de testes; seu [código-fonte é público](https://github.com/saucelabs/sample-app-web).

A suíte contém **15 testes independentes**, cinco por funcionalidade. Isso atende ao mínimo de cinco testes por integrante para equipes de até três pessoas. Para equipes maiores, ampliar a cobertura conforme o número de integrantes.

## Regras de negócio

| Regra | Critério de aceitação |
| --- | --- |
| RN01 | Credenciais válidas permitem acessar o catálogo de produtos. |
| RN02 | Senha incorreta impede o login e apresenta mensagem de erro. |
| RN03 | Usuário bloqueado não pode acessar o catálogo. |
| RN04 | Usuário e senha são obrigatórios para autenticação. |
| RN05 | Adicionar produtos atualiza o contador do carrinho e mantém nome, preço e quantidade dos itens. |
| RN06 | Remover um produto preserva os demais; remover o último esvazia o carrinho e remove o contador. |
| RN07 | Os itens permanecem no carrinho ao navegar entre o catálogo e o carrinho. |
| RN08 | Primeiro nome, sobrenome e código postal são obrigatórios no checkout. |
| RN09 | O resumo apresenta os itens escolhidos, o subtotal, imposto de 8% arredondado para centavos e o total da compra. |
| RN10 | Finalizar a compra apresenta confirmação e esvazia o carrinho. |

## Casos de teste

| Caso | Regra | Ação / dados | Resultado esperado |
| --- | --- | --- | --- |
| CT01 | RN01 | Login com `standard_user` e `secret_sauce` | Acesso a `/inventory.html`, título Products e seis produtos. |
| CT02 | RN02 | Login com senha incorreta | Erro de credenciais e permanência na página de login. |
| CT03 | RN03 | Login com `locked_out_user` | Mensagem de usuário bloqueado e acesso negado. |
| CT04 | RN04 | Enviar login sem usuário | Mensagem Username is required. |
| CT05 | RN04 | Enviar login sem senha | Mensagem Password is required. |
| CT06 | RN05 | Adicionar Sauce Labs Backpack | Contador 1 e item com nome, preço e quantidade corretos. |
| CT07 | RN05 | Adicionar mochila e camiseta | Contador 2 e os dois itens corretos no carrinho. |
| CT08 | RN06 | Remover mochila de um carrinho com dois itens | Apenas a camiseta permanece e o contador fica em 1. |
| CT09 | RN06 | Remover o único produto | Nenhum item e nenhum contador no ícone do carrinho. |
| CT10 | RN07 | Continuar comprando e retornar ao carrinho | A mochila permanece com seus dados originais. |
| CT11 | RN08 | Continuar checkout sem primeiro nome | Mensagem First Name is required e permanência na primeira etapa. |
| CT12 | RN08 | Continuar checkout sem sobrenome | Mensagem Last Name is required e permanência na primeira etapa. |
| CT13 | RN08 | Continuar checkout sem código postal | Mensagem Postal Code is required e permanência na primeira etapa. |
| CT14 | RN09 | Avançar com dois itens e comprador preenchido | Dois itens; subtotal US$ 45,98, imposto US$ 3,68 e total US$ 49,66. |
| CT15 | RN10 | Finalizar o pedido e voltar ao catálogo | Confirmação Thank you for your order! e carrinho vazio. |

Os textos esperados seguem o idioma original da aplicação. O código verifica também as rotas para diferenciar uma mensagem exibida de uma navegação realmente concluída.

## Massa de dados

- Usuário padrão: `standard_user`.
- Usuário bloqueado: `locked_out_user`.
- Senha pública do ambiente: `secret_sauce`.
- Senha inválida: `senha-incorreta`.
- Produtos: Sauce Labs Backpack (US$ 29,99) e Sauce Labs Bolt T-Shirt (US$ 15,99).
- Comprador fictício: Ana Silva, código postal `58000000`.

As credenciais são disponibilizadas publicamente pelo SauceDemo. Os pedidos são simulados e não envolvem pagamento real. Cada teste começa com cookies e armazenamento isolados pelo Cypress e executa suas próprias pré-condições.

## Estrutura do projeto

```text
cypress/
  e2e/
    login.cy.js        # CT01–CT05
    carrinho.cy.js     # CT06–CT10
    checkout.cy.js     # CT11–CT15
  fixtures/
    usuarios.json      # Credenciais dos cenários de login
    produtos.json      # Identificadores, nomes e preços esperados
    comprador.json     # Dados fictícios do checkout
  support/
    e2e.js             # Carrega os custom commands
    commands.js        # Operações reutilizáveis com Cypress.Commands.add
    seletores.js       # Seletores exportados e agrupados por área
cypress.config.js
package.json
package-lock.json
```

## Instalação

Pré-requisitos: Node.js 22, 24 ou 26+, npm e acesso à internet. Recomenda-se uma versão LTS suportada. No Linux, instale as [dependências de sistema exigidas pelo Cypress](https://docs.cypress.io/app/get-started/install-cypress#System-requirements).

Na pasta deste repositório:

```bash
npm ci
npx cypress verify
```

Não é necessário iniciar um servidor local. O Cypress acessa o SauceDemo pela URL configurada em `baseUrl`. O `package-lock.json` fixa as dependências utilizadas.

## Executar pela interface

```bash
npm run cy:open
```

Selecionar **E2E Testing**, escolher um navegador e abrir os arquivos `.cy.js` na lista de testes. Acompanhar os comandos, as asserções e os resultados na interface.

## Executar em headless

Executar todos os testes:

```bash
npm test
```

Escolher um navegador instalado:

```bash
npm test -- --browser chromium
# ou
npm test -- --browser chrome
```

Executar uma funcionalidade:

```bash
npm run cy:run -- --spec cypress/e2e/login.cy.js
npm run cy:run -- --spec cypress/e2e/carrinho.cy.js
npm run cy:run -- --spec cypress/e2e/checkout.cy.js
```

O terminal apresenta o resumo da execução. Os vídeos ficam em `cypress/videos/` e as capturas de falhas em `cypress/screenshots/`; esses artefatos são ignorados pelo Git.