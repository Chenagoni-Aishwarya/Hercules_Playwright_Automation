const { test,expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { Dashboard } = require('../pages/Dashboard');

test('Verify Navigation Works', async ({ page }) => {

    const login = new LoginPage(page);

    await login.gotoLogin();

    await login.login(
        'chenagoniaishwarya@gmail.com',
        'Test@123'
    );

    await login.verifyHomePageLogo();

    const dashboard = new Dashboard(page);

    // Research
    await dashboard.navigateToResearch();
    await page.goBack();

    // Pricing
    await dashboard.navigateToPricing();
    // await page.goBack();

    // About Us
    await dashboard.navigateToAboutUs();
    await page.goBack();

    // Super J
    await dashboard.navigateToSuperJ();
    // await page.goBack();
await page.goto("https://hercules.works/ai")
await page.waitForLoadState()
    // Poseidon
    await dashboard.navigateToPoseidon();

});