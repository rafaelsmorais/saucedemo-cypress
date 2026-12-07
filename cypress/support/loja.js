// Credenciais públicas fornecidas pelo próprio SauceDemo para testes.
export const usuario = 'standard_user';
export const senha = 'secret_sauce';

export const mochila = {
  nome: 'Sauce Labs Backpack',
  seletor: 'sauce-labs-backpack',
  preco: 29.99,
};
export const camiseta = {
  nome: 'Sauce Labs Bolt T-Shirt',
  seletor: 'sauce-labs-bolt-t-shirt',
  preco: 15.99,
};

export function acessarLogin() {
  cy.visit('/');
  cy.get('[data-test="login-button"]').should('be.visible');
}

export function entrar() {
  acessarLogin();
  cy.get('[data-test="username"]').type(usuario);
  cy.get('[data-test="password"]').type(senha, { log: false });
  cy.get('[data-test="login-button"]').click();
  cy.location('pathname').should('eq', '/inventory.html');
  cy.get('[data-test="title"]').should('have.text', 'Products');
}

export function adicionar(produto) {
  cy.get(`[data-test="add-to-cart-${produto.seletor}"]`).click();
  cy.get(`[data-test="remove-${produto.seletor}"]`).should('be.visible');
}

export function abrirCarrinho() {
  cy.get('[data-test="shopping-cart-link"]').click();
  cy.location('pathname').should('eq', '/cart.html');
  cy.get('[data-test="title"]').should('have.text', 'Your Cart');
}

export function preencherComprador() {
  cy.get('[data-test="firstName"]').type('Ana');
  cy.get('[data-test="lastName"]').type('Silva');
  cy.get('[data-test="postalCode"]').type('58000000');
}

export function conferirItem(produto) {
  cy.contains('[data-test="inventory-item"]', produto.nome).within(() => {
    cy.get('[data-test="inventory-item-name"]').should('have.text', produto.nome);
    cy.get('[data-test="inventory-item-price"]').should('have.text', `$${produto.preco.toFixed(2)}`);
    cy.get('[data-test="item-quantity"]').should('have.text', '1');
  });
}
