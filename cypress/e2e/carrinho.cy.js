import { seletores } from '../support/seletores';

describe('Carrinho', () => {
  let mochila;
  let camiseta;

  beforeEach(() => {
    cy.fixture('produtos').then((dados) => {
      ({ mochila, camiseta } = dados);
    });
    cy.fixture('usuarios').then(({ padrao }) => cy.entrar(padrao));
  });

  it('CT06 - adiciona um produto com nome, preço e quantidade corretos', () => {
    cy.adicionarProduto(mochila);
    cy.get(seletores.carrinho.contador).should('have.text', '1');
    cy.abrirCarrinho();
    cy.get(seletores.produto.item).should('have.length', 1);
    cy.conferirItem(mochila);
  });

  it('CT07 - mantém dois produtos diferentes no carrinho', () => {
    cy.adicionarProduto(mochila);
    cy.adicionarProduto(camiseta);
    cy.get(seletores.carrinho.contador).should('have.text', '2');
    cy.abrirCarrinho();
    cy.get(seletores.produto.item).should('have.length', 2);
    cy.conferirItem(mochila);
    cy.conferirItem(camiseta);
  });

  it('CT08 - remove um produto sem remover o outro', () => {
    cy.adicionarProduto(mochila);
    cy.adicionarProduto(camiseta);
    cy.abrirCarrinho();
    cy.get(seletores.produto.remover(mochila.id)).click();
    cy.get(seletores.produto.item).should('have.length', 1);
    cy.get(seletores.produto.nome).should('not.contain.text', mochila.nome);
    cy.get(seletores.carrinho.contador).should('have.text', '1');
    cy.conferirItem(camiseta);
  });

  it('CT09 - esvazia o carrinho ao remover o último produto', () => {
    cy.adicionarProduto(mochila);
    cy.abrirCarrinho();
    cy.get(seletores.produto.remover(mochila.id)).click();
    cy.get(seletores.produto.item).should('not.exist');
    cy.get(seletores.carrinho.contador).should('not.exist');
  });

  it('CT10 - preserva o produto ao continuar comprando e voltar ao carrinho', () => {
    cy.adicionarProduto(mochila);
    cy.abrirCarrinho();
    cy.get(seletores.carrinho.continuarComprando).click();
    cy.location('pathname').should('eq', '/inventory.html');
    cy.get(seletores.produto.remover(mochila.id)).should('be.visible');
    cy.get(seletores.carrinho.contador).should('have.text', '1');
    cy.abrirCarrinho();
    cy.get(seletores.produto.item).should('have.length', 1);
    cy.conferirItem(mochila);
  });
});
