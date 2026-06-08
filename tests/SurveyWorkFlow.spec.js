const { test } = require('@playwright/test');

const { LoginPage } = require('../pages/LoginPage');
const { Survey } = require('../pages/Survey');

test('Survey workflow', async ({ page }) => {

    const login = new LoginPage(page);

    await login.gotoLogin();
    await login.login(
        'chenagoniaishwarya@gmail.com',
        'Test@123'
    );

    const survey = new Survey(page);

    // Verify Survey Module
    await survey.verifySurveyModel();

    // Create Survey
    await survey.createSurvey();

    await page.pause();
});