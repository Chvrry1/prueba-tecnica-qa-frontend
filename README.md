# SauceDemo Automation Testing

Este repositorio contiene las pruebas automatizadas para los flujos de login, carrito y checkout en SauceDemo utilizando Cucumber (BDD).

## Requisitos Previos
* Java JDK 21 o superior.
* Apache Maven instalado y configurado en las variables de entorno.

## Estructura del Proyecto
* `features/`: Archivos `.feature`.
* `pageobjects/`: Clases Page Object Model (POM).
* `setup/hooks.js`: Configuraciones de ciclo de vida.

## Estrategia y patrones
Pruebas BDD y modularización mediante POM.

```bash
mvn test