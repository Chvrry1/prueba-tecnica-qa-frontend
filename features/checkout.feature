@api_checkout
Feature: Checkout

  @compra @positivo
  Scenario: Compra exitosa
    Given que el cliente tiene el producto "Sauce Labs Backpack" en el carrito
    When completa la compra con nombre "Juan", apellido "Perez" y código postal "12345"
    Then debería visualizar el mensaje "Thank you for your order!"