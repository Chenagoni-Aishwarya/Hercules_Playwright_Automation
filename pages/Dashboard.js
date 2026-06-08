const { expect } = require('@playwright/test');

class Dashboard {

    constructor(page) {
        this.page = page;

        // Navigation Menu
        this.homeNavigation = "//li[contains(.,'Home')]";
        this.researchNavigation = "//li[contains(normalize-space(),'Research')]";
        this.pricingNavigation = "(//a[contains(normalize-space(),'Pricing')])[1]";
        this.aboutUsNavigation = "//li[contains(.,'About Us')]";
        this.superJNavigation = "//a[contains(normalize-space(),'Super J')]";
        this.poseidonNavigation = "//a[normalize-space()='Poseidon']";

        // Page Validations
        this.researchPageText = "//h2[contains(normalize-space(),'Meet the teams who predict the future')]";

        this.pricingUpgradeText = "//div[.='Upgrade Your Plan']";
        this.pricingCloseIcon = "//img[@alt='cross icon']";

        this.aboutUsText = "//p[contains(@class,'mt-[32px] lg:mt-0 text-center [text-justify:inter-word]')]";
this.logo="(//img[@alt='Unilever Logo'])[1]"
this.superJPageButton =
'//button[contains(normalize-space(),"Start Now, It\'s free")]';
        this.poseidonLogo = "//img[@alt='Poseidon']";
    }

    async navigateToResearch() {

        await this.page.locator(this.researchNavigation).click();

        await expect(
            this.page.locator(this.researchPageText)
        ).toBeVisible();
    }

    async navigateToPricing() {

        await this.page.locator(this.pricingNavigation).click();

        await expect(
            this.page.locator(this.pricingUpgradeText)
        ).toBeVisible();

        await this.page.locator(this.pricingCloseIcon).click();
    }

    async navigateToAboutUs() {

        await this.page.locator(this.aboutUsNavigation).click();
await expect(
    this.page.locator(this.logo)
).toBeVisible();       
    }

    async navigateToSuperJ() {

        await this.page.locator(this.superJNavigation).click();

        await expect(
            this.page.locator(this.superJPageButton)
        ).toBeVisible();
    }

    async navigateToPoseidon() {

        await this.page.locator(this.poseidonNavigation).click();

        await expect(
            this.page.locator(this.poseidonLogo)
        ).toBeVisible();
    }
}

module.exports = { Dashboard };