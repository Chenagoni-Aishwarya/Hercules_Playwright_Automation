const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');

test('Verify the Homepage is loaded', async ({ page }) => {

    const login = new LoginPage(page);

    await login.gotoLogin();

    await login.login(
        'chenagoniaishwarya@gmail.com',
        'Test@123'
    );

    await login.verifyHomePageLogo();
    await page.waitForLoadState();



    // SuperJ
await page.goBack();


});
    // const login = new LoginPage(page);
    // const home = new HomePage(page);

    // await page.goto('https://hercules.works');
    // await page.waitForLoadState();


    // await login.login();

    // await home.verifyHomePageLoaded();

    // await home.verifyNavigation();
