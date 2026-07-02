class CheckoutPage {

    constructor(page) {

        this.page = page;

    }

    async fillInformation(first, last, zip) {

        await this.page.fill('#first-name', first);
        await this.page.fill('#last-name', last);
        await this.page.fill('#postal-code', zip);

        await this.page.click('#continue');

    }

    async finishPurchase() {

        await this.page.click('#finish');

    }

    async getConfirmation() {

        return await this.page.textContent('.complete-header');

    }

}

module.exports = { CheckoutPage };