// cypress/support/pages/LoginPage.js
class LoginPage {
  visit() {
    cy.visit('/login');
    return this;
  }

  fillEmail(email) {
    cy.get('[data-cy=email-input]').type(email);
    return this;
  }

  fillPassword(password) {
    cy.get('[data-cy=password-input]').type(password);
    return this;
  }

  submit() {
    cy.get('[data-cy=login-button]').click();
    return this;
  }

  login(email, password) {
    return this.fillEmail(email)
               .fillPassword(password)
               .submit();
  }

  shouldShowError(message) {
    cy.get('[data-cy=error-message]').should('contain', message);
    return this;
  }

  shouldRedirectToDashboard() {
    cy.url().should('include', '/dashboard');
    return this;
  }
}

export default new LoginPage();

// Uso en tests
import LoginPage from '../support/pages/LoginPage';

it('login exitoso', () => {
  LoginPage.visit()
           .login('user@test.com', 'password')
           .shouldRedirectToDashboard();
});

it('login fallido', () => {
  LoginPage.visit()
           .login('wrong@email.com', 'wrongpass')
           .shouldShowError('Credenciales inválidas');
});