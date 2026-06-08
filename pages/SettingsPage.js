const { expect } = require('@playwright/test');

class SettingsPage {

    constructor(page) {
        this.page = page;
        this.profile=(page.locator(".fixed").first()).locator(".cursor-pointer").last()
        this.actionMenuAnyItem=page.locator('h3[class*="text"]')
        this.settingsMenu = page.locator('[class="pt-4 w-full"] h3[class*="text"]')
        this.firstName = page.locator("(//input[@type='text'])[1]")
        this.lastName = page.getByRole('textbox').nth(1);
        this.Dropdown = page.locator("//img[contains(@class,'transition-transform duration-300 ease-in-out')]");
        this.advertisingOption = page.locator("//p[normalize-space()='Advertising']")
        this.billingTab = page.locator('button:has-text("Billing")');
        this.upgradePlanButton = page.getByRole('button', { name: 'Upgrade Plan' }).first()
    }

    async openSettings() {
        await this.profile.click();
        await this.actionMenuAnyItem.last().waitFor()
        await this.settingsMenu.filter({hasText:'Settings'}).click()
    }

    async updateProfile(firstName,lastName) {

        await this.firstName.fill(firstName);

        await this.lastName.fill(lastName);

        await this.Dropdown.click();

        await this.advertisingOption.click();
    }
     async verifyUpdatedName(name) {
        await expect(
            this.page.getByText(`Hi, ${name}`)
        ).toBeVisible();
    }
    async navigateToHomePage() {
    await this.page.goto('https://hercules.works/ai');
}
    async openBilling() {
    await this.billingTab.click();
}
async clickUpgradePlan() {
    await this.upgradePlanButton.click();
}


}

module.exports = { SettingsPage };