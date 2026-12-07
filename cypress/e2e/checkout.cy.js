import { entrar, adicionar, abrirCarrinho, preencherComprador, conferirItem, mochila, camiseta } from '../support/loja';

describe('Checkout', () => {
  beforeEach(() => {
    entrar();
    adicionar(mochila);
    adicionar(camiseta);
    abrirCarrinho();
    cy.get('[data-test="checkout"]').click();
    cy.location('pathname').should('eq', '/checkout-step-one.html');
  });

  it('CT11 - exige o primeiro nome do comprador', () => {
    cy.get('[data-test="lastName"]').type('Silva');
    cy.get('[data-test="postalCode"]').type('58000000');
    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="error"]').should('be.visible').and('contain.text', 'First Name is required');
    cy.location('pathname').should('eq', '/checkout-step-one.html');
  });

  it('CT12 - exige o sobrenome do comprador', () => {
    cy.get('[data-test="firstName"]').type('Ana');
    cy.get('[data-test="postalCode"]').type('58000000');
    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="error"]').should('be.visible').and('contain.text', 'Last Name is required');
    cy.location('pathname').should('eq', '/checkout-step-one.html');
  });

  it('CT13 - exige o código postal do comprador', () => {
    cy.get('[data-test="firstName"]').type('Ana');
    cy.get('[data-test="lastName"]').type('Silva');
    cy.get('[data-test="continue"]').click();
    cy.get('[data-test="error"]').should('be.visible').and('contain.text', 'Postal Code is required');
    cy.location('pathname').should('eq', '/checkout-step-one.html');
  });

  it('CT14 - apresenta os itens e calcula subtotal, imposto e total', () => {
    preencherComprador();
    cy.get('[data-test="continue"]').click();
    cy.location('pathname').should('eq', '/checkout-step-two.html');
    cy.get('[data-test="inventory-item"]').should('have.length', 2);
    conferirItem(mochila);
    conferirItem(camiseta);
    const subtotal = mochila.preco + camiseta.preco;
    const imposto = Math.round(subtotal * 0.08 * 100) / 100;
    cy.get('[data-test="subtotal-label"]').should('have.text', `Item total: $${subtotal.toFixed(2)}`);
    cy.get('[data-test="tax-label"]').should('have.text', `Tax: $${imposto.toFixed(2)}`);
    cy.get('[data-test="total-label"]').should('have.text', `Total: $${(subtotal + imposto).toFixed(2)}`);
  });

  it('CT15 - conclui a compra simulada e esvazia o carrinho', () => {
    preencherComprador();
    cy.get('[data-test="continue"]').click();
    cy.location('pathname').should('eq', '/checkout-step-two.html');
    cy.get('[data-test="finish"]').click();
    cy.location('pathname').should('eq', '/checkout-complete.html');
    cy.get('[data-test="complete-header"]').should('be.visible').and('have.text', 'Thank you for your order!');
    cy.get('[data-test="shopping-cart-badge"]').should('not.exist');
    cy.get('[data-test="back-to-products"]').click();
    cy.location('pathname').should('eq', '/inventory.html');
    abrirCarrinho();
    cy.get('[data-test="inventory-item"]').should('not.exist');
  });
});
