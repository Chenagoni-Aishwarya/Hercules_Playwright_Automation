const { test } = require('@playwright/test');

const { LoginPage } = require('../pages/LoginPage');
const { SettingsPage } = require('../pages/SettingsPage');

test('Update Settings', async ({ page }) => {

    const login = new LoginPage(page);

    await login.gotoLogin();

    await login.login(
        'chenagoniaishwarya@gmail.com',
        'Test@123'
    );

    const settings = new SettingsPage(page);

    await settings.openSettings();

    await settings.updateProfile(
        'Shivan',
        'Shivani'
    );

    // Navigate back to Homepage
    await settings.navigateToHomePage();

    // Verify updated name on Homepage
    await settings.verifyUpdatedName('Shivani');
    await settings.openSettings();
    await settings.openBilling();

});