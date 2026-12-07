import { seletores } from '../support/seletores';

describe('Checkout', () => {
  let mochila;
  let camiseta;
  let comprador;

  beforeEach(() => {
    cy.fixture('comprador').then((dados) => { comprador = dados; });
    cy.fixture('usuarios').then(({ padrao }) => cy.entrar(padrao));
    cy.fixture('produtos').then((dados) => {
      ({ mochila, camiseta } = dados);
      cy.adicionarProduto(mochila);
      cy.adicionarProduto(camiseta);
    });
    cy.abrirCarrinho();
    cy.get(seletores.carrinho.checkout).click();
    cy.location('pathname').should('eq', '/checkout-step-one.html');
  });

  it('CT11 - exige o primeiro nome do comprador', () => {
    cy.preencherComprador({ sobrenome: comprador.sobrenome, cep: comprador.cep });
    cy.get(seletores.checkout.continuar).click();
    cy.get(seletores.comum.erro).should('be.visible').and('contain.text', 'First Name is required');
    cy.location('pathname').should('eq', '/checkout-step-one.html');
  });

  it('CT12 - exige o sobrenome do comprador', () => {
    cy.preencherComprador({ nome: comprador.nome, cep: comprador.cep });
    cy.get(seletores.checkout.continuar).click();
    cy.get(seletores.comum.erro).should('be.visible').and('contain.text', 'Last Name is required');
    cy.location('pathname').should('eq', '/checkout-step-one.html');
  });

  it('CT13 - exige o código postal do comprador', () => {
    cy.preencherComprador({ nome: comprador.nome, sobrenome: comprador.sobrenome });
    cy.get(seletores.checkout.continuar).click();
    cy.get(seletores.comum.erro).should('be.visible').and('contain.text', 'Postal Code is required');
    cy.location('pathname').should('eq', '/checkout-step-one.html');
  });

  it('CT14 - apresenta os itens e calcula subtotal, imposto e total', () => {
    cy.preencherComprador(comprador);
    cy.get(seletores.checkout.continuar).click();
    cy.location('pathname').should('eq', '/checkout-step-two.html');
    cy.get(seletores.produto.item).should('have.length', 2);
    cy.conferirItem(mochila);
    cy.conferirItem(camiseta);
    const subtotal = mochila.preco + camiseta.preco;
    const imposto = Math.round(subtotal * 0.08 * 100) / 100;
    cy.get(seletores.checkout.subtotal).should('have.text', `Item total: $${subtotal.toFixed(2)}`);
    cy.get(seletores.checkout.imposto).should('have.text', `Tax: $${imposto.toFixed(2)}`);
    cy.get(seletores.checkout.total).should('have.text', `Total: $${(subtotal + imposto).toFixed(2)}`);
  });

  it('CT15 - conclui a compra simulada e esvazia o carrinho', () => {
    cy.preencherComprador(comprador);
    cy.get(seletores.checkout.continuar).click();
    cy.location('pathname').should('eq', '/checkout-step-two.html');
    cy.get(seletores.checkout.finalizar).click();
    cy.location('pathname').should('eq', '/checkout-complete.html');
    cy.get(seletores.checkout.confirmacao).should('be.visible').and('have.text', 'Thank you for your order!');
    cy.get(seletores.carrinho.contador).should('not.exist');
    cy.get(seletores.checkout.voltarAosProdutos).click();
    cy.location('pathname').should('eq', '/inventory.html');
    cy.abrirCarrinho();
    cy.get(seletores.produto.item).should('not.exist');
  });
});
