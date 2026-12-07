import { seletores } from './seletores';

Cypress.Commands.add('acessarLogin', () => {
  cy.visit('/');
  cy.get(seletores.login.entrar).should('be.visible');
});

// Recebe credenciais explicitamente para permitir também os cenários negativos.
Cypress.Commands.add('preencherLogin', ({ usuario, senha }) => {
  if (usuario) cy.get(seletores.login.usuario).type(usuario);
  if (senha) cy.get(seletores.login.senha).type(senha, { log: false });
});

Cypress.Commands.add('entrar', (credenciais) => {
  cy.acessarLogin();
  cy.preencherLogin(credenciais);
  cy.get(seletores.login.entrar).click();
  cy.location('pathname').should('eq', '/inventory.html');
  cy.get(seletores.comum.titulo).should('have.text', 'Products');
});

Cypress.Commands.add('adicionarProduto', (produto) => {
  cy.get(seletores.produto.adicionar(produto.id)).click();
  cy.get(seletores.produto.remover(produto.id)).should('be.visible');
});

Cypress.Commands.add('abrirCarrinho', () => {
  cy.get(seletores.carrinho.link).click();
  cy.location('pathname').should('eq', '/cart.html');
  cy.get(seletores.comum.titulo).should('have.text', 'Your Cart');
});

Cypress.Commands.add('preencherComprador', ({ nome, sobrenome, cep }) => {
  if (nome) cy.get(seletores.checkout.nome).type(nome);
  if (sobrenome) cy.get(seletores.checkout.sobrenome).type(sobrenome);
  if (cep) cy.get(seletores.checkout.cep).type(cep);
});

Cypress.Commands.add('conferirItem', (produto) => {
  cy.contains(seletores.produto.item, produto.nome).within(() => {
    cy.get(seletores.produto.nome).should('have.text', produto.nome);
    cy.get(seletores.produto.preco).should('have.text', `$${produto.preco.toFixed(2)}`);
    cy.get(seletores.produto.quantidade).should('have.text', '1');
  });
});
