// cypress/integration/user-registration.spec.js
describe('Registro de Usuario', () => {
  beforeEach(() => {
    // Limpiar estado entre tests
    cy.clearLocalStorage();
    cy.clearCookies();

    // Visitar página
    cy.visit('/register');
  });

  it('usuario puede registrarse exitosamente', () => {
    // Arrange - Preparar datos
    const userData = {
      name: 'Juan Pérez',
      email: `juan${Date.now()}@test.com`, // Email único
      password: 'password123'
    };

    // Act - Ejecutar acciones del usuario
    cy.get('[data-cy=name-input]').type(userData.name);
    cy.get('[data-cy=email-input]').type(userData.email);
    cy.get('[data-cy=password-input]').type(userData.password);
    cy.get('[data-cy=confirm-password-input]').type(userData.password);

    cy.get('[data-cy=register-button]').click();

    // Assert - Verificar resultado
    cy.url().should('include', '/dashboard');
    cy.get('[data-cy=welcome-message]').should('contain', userData.name);

    // Verificar persistencia (login automático)
    cy.reload();
    cy.url().should('include', '/dashboard');
  });

  it('muestra errores de validación', () => {
    // Act
    cy.get('[data-cy=register-button]').click();

    // Assert
    cy.get('[data-cy=name-error]').should('contain', 'Nombre requerido');
    cy.get('[data-cy=email-error]').should('contain', 'Email requerido');
    cy.get('[data-cy=password-error]').should('contain', 'Contraseña requerida');

    // Verificar que no se envió formulario
    cy.url().should('include', '/register');
  });

  it('previene registro con email duplicado', () => {
    // Arrange - Crear usuario existente
    cy.request('POST', '/api/users', {
      name: 'Usuario Existente',
      email: 'existing@test.com',
      password: 'password123'
    });

    // Act - Intentar registrar con mismo email
    cy.get('[data-cy=name-input]').type('Juan Pérez');
    cy.get('[data-cy=email-input]').type('existing@test.com');
    cy.get('[data-cy=password-input]').type('password123');
    cy.get('[data-cy=confirm-password-input]').type('password123');
    cy.get('[data-cy=register-button]').click();

    // Assert
    cy.get('[data-cy=email-error]').should('contain', 'Email ya registrado');
    cy.url().should('include', '/register');
  });
});