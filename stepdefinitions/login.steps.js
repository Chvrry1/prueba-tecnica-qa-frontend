const assert = require('assert');
const { Given, When, Then } = require('@cucumber/cucumber');
const { LoginPage } = require('../pageobjects/LoginPage');

let login;

Given('que el cliente se encuentra en SauceDemo', async function () {

    login = new LoginPage(global.page);

    await login.open();

});

When(
    'inicia sesión con usuario {string} y contraseña {string}',
    async function (user, password) {

        await login.login(user, password);

    });

Then('debería visualizar la página de productos', async function () {

    assert(global.page.url().includes('inventory'));

});

Then('debería visualizar el mensaje de error {string}', async function (mensaje) {

    const error = await login.getError();

    assert.strictEqual(error.trim(), mensaje)

});