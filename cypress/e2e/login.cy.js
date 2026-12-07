import { acessarLogin, senha, usuario } from '../support/loja';

describe('Login', () => {
  beforeEach(acessarLogin);

  it('CT01 - permite entrar com credenciais válidas', () => {
    cy.get('[data-test="username"]').type(usuario);
    cy.get('[data-test="password"]').type(senha, { log: false });
    cy.get('[data-test="login-button"]').click();
    cy.location('pathname').should('eq', '/inventory.html');
    cy.get('[data-test="title"]').should('have.text', 'Products');
    cy.get('[data-test="inventory-item"]').should('have.length', 6);
  });

  it('CT02 - rejeita senha incorreta', () => {
    cy.get('[data-test="username"]').type(usuario);
    cy.get('[data-test="password"]').type('senha-incorreta', { log: false });
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="error"]').should('be.visible')
      .and('contain.text', 'Username and password do not match any user in this service');
    cy.location('pathname').should('eq', '/');
  });

  it('CT03 - impede o acesso do usuário bloqueado', () => {
    cy.get('[data-test="username"]').type('locked_out_user');
    cy.get('[data-test="password"]').type(senha, { log: false });
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="error"]').should('be.visible')
      .and('contain.text', 'Sorry, this user has been locked out.');
    cy.location('pathname').should('eq', '/');
  });

  it('CT04 - exige o nome de usuário', () => {
    cy.get('[data-test="password"]').type(senha, { log: false });
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="error"]').should('be.visible').and('contain.text', 'Username is required');
    cy.location('pathname').should('eq', '/');
  });

  it('CT05 - exige a senha', () => {
    cy.get('[data-test="username"]').type(usuario);
    cy.get('[data-test="login-button"]').click();
    cy.get('[data-test="error"]').should('be.visible').and('contain.text', 'Password is required');
    cy.location('pathname').should('eq', '/');
  });
});
