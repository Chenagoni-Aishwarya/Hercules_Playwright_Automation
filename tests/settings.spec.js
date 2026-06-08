const { test } = require('@playwright/test');

const { LoginPage } = require('../pages/LoginPage');
const { SettingsPage } = require('../pages/SettingsPage');
const { PricingPage } = require('../pages/PricingPage');

test('Update Settings and Upgrade Plan', async ({ page }) => {

    // Login
    const login = new LoginPage(page);

    await login.gotoLogin();

    await login.login(
        'chenagoniaishwarya@gmail.com',
        'Test@123'
    );

    // Settings Page
    const settings = new SettingsPage(page);

    await settings.openSettings();

    await settings.updateProfile(
        'Shivan',
        'Shivani'
    );

    // Verify updated profile on homepage
    await settings.navigateToHomePage();

    await settings.verifyUpdatedName('Shivani');

    // Open Settings again
    await settings.openSettings();

    // Billing
    await settings.openBilling();

    // Navigate to Pricing page
    await settings.clickUpgradePlan();

    // Pricing Page
    const pricing = new PricingPage(page);

    // Select Starter Monthly Plan
    await pricing.selectStarterMonthlyPlan();

    await page.pause();
});
