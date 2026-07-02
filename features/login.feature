@api_login
Feature: Login en la pagina de SauceDemo

  @login @positivo
  Scenario: Login exitoso
    Given que el cliente se encuentra en SauceDemo
    When inicia sesión con usuario "standard_user" y contraseña "secret_sauce"
    Then debería visualizar la página de productos

  @login @negativo
  Scenario: Login con usuario bloqueado
    Given que el cliente se encuentra en SauceDemo
    When inicia sesión con usuario "locked_out_user" y contraseña "secret_sauce"
    Then debería visualizar el mensaje de error "Epic sadface: Sorry, this user has been locked out."

  @login @negativo
  Scenario Outline: Login con credenciales inválidas
    Given que el cliente se encuentra en SauceDemo
    When inicia sesión con usuario "<usuario>" y contraseña "<password>"
    Then debería visualizar el mensaje de error "<mensaje>"

    Examples:
      | usuario          | password     | mensaje                                                                    |
      | usuario_invalido | secret_sauce | Epic sadface: Username and password do not match any user in this service |
      | standard_user    | clave_falsa  | Epic sadface: Username and password do not match any user in this service |