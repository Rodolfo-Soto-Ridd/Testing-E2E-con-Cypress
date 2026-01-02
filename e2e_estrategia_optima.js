// Unit tests: Cobertura alta de lógica
test('calculaTotal maneja descuentos correctamente', () => {
  expect(calcularTotal(100, 0.1)).toBe(90);
});

// Integration tests: APIs y DB
test('POST /orders crea orden completa', async () => {
  const order = await createOrder({ productId: 1, userId: 123 });
  expect(order.status).toBe('pending');
});

// E2E tests: Flujos críticos de usuario
it('usuario puede comprar producto completo', () => {
  cy.visit('/products/1');
  cy.get('[data-cy=add-to-cart]').click();
  cy.get('[data-cy=checkout]').click();
  // ... flujo completo de compra
  cy.url().should('include', '/order-confirmation');
});