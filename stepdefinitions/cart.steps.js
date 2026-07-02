const assert = require('assert');
const { Given, When, Then } = require('@cucumber/cucumber');

const { LoginPage } = require('../pageobjects/LoginPage');
const { ProductsPage } = require('../pageobjects/ProductsPage');
const { CartPage } = require('../pageobjects/CartPage');

let login;
let products;
let cart;

Given('que el cliente inició sesión correctamente', async () => {

    login = new LoginPage(global.page);
    products = new ProductsPage(global.page);
    cart = new CartPage(global.page);

    await login.open();
    await login.login('standard_user', 'secret_sauce');

});

When('agrega el producto {string}', async (producto) => {

    await products.addBackpack();
    await products.openCart();

});

Then('el carrito debería contener el producto {string}', async (producto) => {

    const nombre = await cart.getProductName();

    assert.equal(nombre, producto);

});