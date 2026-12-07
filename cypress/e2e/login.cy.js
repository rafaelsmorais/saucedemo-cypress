import { seletores } from '../support/seletores';

describe('Login', () => {
  let usuarios;

  beforeEach(() => {
    cy.fixture('usuarios').then((dados) => { usuarios = dados; });
    cy.acessarLogin();
  });

  it('CT01 - permite entrar com credenciais válidas', () => {
    cy.preencherLogin(usuarios.padrao);
    cy.get(seletores.login.entrar).click();
    cy.location('pathname').should('eq', '/inventory.html');
    cy.get(seletores.comum.titulo).should('have.text', 'Products');
    cy.get(seletores.produto.item).should('have.length', 6);
  });

  it('CT02 - rejeita senha incorreta', () => {
    cy.preencherLogin(usuarios.invalido);
    cy.get(seletores.login.entrar).click();
    cy.get(seletores.comum.erro).should('be.visible')
      .and('contain.text', 'Username and password do not match any user in this service');
    cy.location('pathname').should('eq', '/');
  });

  it('CT03 - impede o acesso do usuário bloqueado', () => {
    cy.preencherLogin(usuarios.bloqueado);
    cy.get(seletores.login.entrar).click();
    cy.get(seletores.comum.erro).should('be.visible')
      .and('contain.text', 'Sorry, this user has been locked out.');
    cy.location('pathname').should('eq', '/');
  });

  it('CT04 - exige o nome de usuário', () => {
    cy.preencherLogin({ senha: usuarios.padrao.senha });
    cy.get(seletores.login.entrar).click();
    cy.get(seletores.comum.erro).should('be.visible').and('contain.text', 'Username is required');
    cy.location('pathname').should('eq', '/');
  });

  it('CT05 - exige a senha', () => {
    cy.preencherLogin({ usuario: usuarios.padrao.usuario });
    cy.get(seletores.login.entrar).click();
    cy.get(seletores.comum.erro).should('be.visible').and('contain.text', 'Password is required');
    cy.location('pathname').should('eq', '/');
  });
});
