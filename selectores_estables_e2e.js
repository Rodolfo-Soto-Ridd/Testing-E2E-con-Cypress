// ❌ Mal - selectores frágiles
cy.get('.btn-primary').click(); // Puede cambiar
cy.get('#submit-btn').click(); // IDs pueden cambiar

// ✅ Bien - data attributes específicos
cy.get('[data-cy=submit-button]').click();
cy.get('[data-cy=user-name]').type('Juan');

// En JSX
<button data-cy="submit-button">Enviar</button>