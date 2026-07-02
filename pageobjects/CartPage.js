class CartPage {

    constructor(page) {

        this.page = page;

        this.product = '.inventory_item_name';
        this.checkout = '#checkout';

    }

    async getProductName() {

        return await this.page.textContent(this.product);

    }

    async checkoutProduct() {
        await this.page.click(this.checkout);

    }

}

module.exports = { CartPage };