@api_carrito
Feature: Carrito

  @agregar_producto @positivo
  Scenario: Agregar producto al carrito
    Given que el cliente inició sesión correctamente
    When agrega el producto "Sauce Labs Backpack"
    Then el carrito debería contener el producto "Sauce Labs Backpack"