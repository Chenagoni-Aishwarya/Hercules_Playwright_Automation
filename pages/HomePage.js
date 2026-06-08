const { expect } = require('@playwright/test');

class HomePage {

    constructor(page) {

        this.page = page;

        this.logo =
            page.getByRole('img', {
                name: 'hercules-logo'
            });

        this.homeMenu =
            page.locator('#main-content')
                .getByText('Home');

        this.researchMenu =
            page.getByText('Research', {
                exact: true
            });

        this.pricingMenu =
            page.getByRole('link', {
                name: 'Pricing'
            });

        this.aboutUsMenu =
            page.getByText('About Us');    
    }
    async verifyHomePageLoaded() {
        await expect(this.logo).toBeVisible();
    }

    async verifyNavigation() {

        await this.homeMenu.click();

        await this.researchMenu.click();

        await expect(
            this.page.getByRole('heading', {
                name: 'Meet the teams who predict'
            })
        ).toBeVisible();

        await this.pricingMenu.click();

        await expect(
            this.page.getByRole('heading', {
                name: 'Free Plan'
            }).nth(1)
        ).toBeVisible();

        await this.page.goto(
            'https://hercules.works/research'
        );

        await this.aboutUsMenu.click();

        await expect(
            this.page.getByRole('img', {
                name: 'About us background'
            })
        ).toBeVisible();
    }
}

module.exports = { HomePage };