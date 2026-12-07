import { entrar, adicionar, abrirCarrinho, conferirItem, mochila, camiseta } from '../support/loja';

describe('Carrinho', () => {
  beforeEach(entrar);

  it('CT06 - adiciona um produto com nome, preço e quantidade corretos', () => {
    adicionar(mochila);
    cy.get('[data-test="shopping-cart-badge"]').should('have.text', '1');
    abrirCarrinho();
    cy.get('[data-test="inventory-item"]').should('have.length', 1);
    conferirItem(mochila);
  });

  it('CT07 - mantém dois produtos diferentes no carrinho', () => {
    adicionar(mochila);
    adicionar(camiseta);
    cy.get('[data-test="shopping-cart-badge"]').should('have.text', '2');
    abrirCarrinho();
    cy.get('[data-test="inventory-item"]').should('have.length', 2);
    conferirItem(mochila);
    conferirItem(camiseta);
  });

  it('CT08 - remove um produto sem remover o outro', () => {
    adicionar(mochila);
    adicionar(camiseta);
    abrirCarrinho();
    cy.get(`[data-test="remove-${mochila.seletor}"]`).click();
    cy.get('[data-test="inventory-item"]').should('have.length', 1);
    cy.get('[data-test="inventory-item-name"]').should('not.contain.text', mochila.nome);
    cy.get('[data-test="shopping-cart-badge"]').should('have.text', '1');
    conferirItem(camiseta);
  });

  it('CT09 - esvazia o carrinho ao remover o último produto', () => {
    adicionar(mochila);
    abrirCarrinho();
    cy.get(`[data-test="remove-${mochila.seletor}"]`).click();
    cy.get('[data-test="inventory-item"]').should('not.exist');
    cy.get('[data-test="shopping-cart-badge"]').should('not.exist');
  });

  it('CT10 - preserva o produto ao continuar comprando e voltar ao carrinho', () => {
    adicionar(mochila);
    abrirCarrinho();
    cy.get('[data-test="continue-shopping"]').click();
    cy.location('pathname').should('eq', '/inventory.html');
    cy.get(`[data-test="remove-${mochila.seletor}"]`).should('be.visible');
    cy.get('[data-test="shopping-cart-badge"]').should('have.text', '1');
    abrirCarrinho();
    cy.get('[data-test="inventory-item"]').should('have.length', 1);
    conferirItem(mochila);
  });
});
