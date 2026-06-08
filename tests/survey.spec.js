const { test } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { SurveyPage } = require('../pages/SurveyPage');

test('Survey Creation Validation', async ({ page }) => {

    const login = new LoginPage(page);
    const survey = new SurveyPage(page);

    await page.goto('https://hercules.works');

    await login.login();

    await survey.createSurvey();

    await survey.verifySurveyCreated();
});