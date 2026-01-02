// cypress/support/commands.js
Cypress.Commands.add('createUser', (userData) => {
  cy.request('POST', '/api/users', userData)
    .then((response) => {
      expect(response.status).to.eq(201);
      return response.body;
    });
});

Cypress.Commands.add('cleanupTestData', () => {
  cy.request('DELETE', '/api/test-data');
});

// Uso
beforeEach(() => {
  cy.cleanupTestData();
  cy.createUser({ name: 'Test User', email: 'test@example.com' });
});