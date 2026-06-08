class PricingPage {

    constructor(page) {
        this.page = page;

        this.upgradeToStarterMonthly =
            page.getByRole('button', {
                name: 'Upgrade to Starter Monthly'
            });
    }

    async selectStarterMonthlyPlan() {
        await this.upgradeToStarterMonthly.click();
    }
}

module.exports = { PricingPage };