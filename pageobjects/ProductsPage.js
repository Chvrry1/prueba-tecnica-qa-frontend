class ProductsPage {

    constructor(page) {

        this.page = page;

        this.backpack = '#add-to-cart-sauce-labs-backpack';
        this.cart = '.shopping_cart_link';

    }

    async addBackpack() {

        await this.page.click(this.backpack);

    }

    async openCart() {

        await this.page.click(this.cart);

    }

}

module.exports = { ProductsPage };