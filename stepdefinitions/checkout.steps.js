const assert = require('assert');
const { Given, When, Then } = require('@cucumber/cucumber');

const { LoginPage } = require('../pageobjects/LoginPage');
const { ProductsPage } = require('../pageobjects/ProductsPage');
const { CartPage } = require('../pageobjects/CartPage');
const { CheckoutPage } = require('../pageobjects/CheckoutPage');

let checkout;

Given('que el cliente tiene el producto {string} en el carrito', async (producto) => {

    const login = new LoginPage(global.page);
    const products = new ProductsPage(global.page);
    const cart = new CartPage(global.page);

    checkout = new CheckoutPage(global.page);

    await login.open();
    await login.login('standard_user', 'secret_sauce');

    await products.addBackpack();
    await products.openCart();

    await cart.checkoutProduct();

});

When('completa la compra con nombre {string}, apellido {string} y código postal {string}', async (nombre, apellido, zip) => {
    await checkout.fillInformation(nombre, apellido, zip);
    await checkout.finishPurchase();
});

Then('debería visualizar el mensaje {string}', async (mensajeEsperado) => {
    const texto = await checkout.getConfirmation();
    assert.strictEqual(texto.trim(), mensajeEsperado);
});