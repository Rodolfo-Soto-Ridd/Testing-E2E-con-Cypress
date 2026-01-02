// cypress/support/commands.js
Cypress.Commands.add('login', (email, password) => {
  cy.session([email, password], () => {
    cy.visit('/login');
    cy.get('[data-cy=email]').type(email);
    cy.get('[data-cy=password]').type(password);
    cy.get('[data-cy=login]').click();
    cy.url().should('not.include', '/login');
  });
});

// Uso en tests
beforeEach(() => {
  cy.login('user@test.com', 'password');
});