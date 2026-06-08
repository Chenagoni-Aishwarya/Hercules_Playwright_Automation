const { test } = require('@playwright/test');

const { LoginPage } =
require('../pages/LoginPage');

const { SurveyPage } =
require('../pages/SurveyPage');

const { QuestionPage } =
require('../pages/QuestionPage');

test('Question CRUD Validation', async ({ page }) => {

    const login = new LoginPage(page);

    const survey = new SurveyPage(page);

    const question = new QuestionsPage(page);

    await page.goto('https://hercules.works');

    await login.login();

    await survey.createSurvey();

    await question.addQuestion();

    await question.editQuestion();

    await question.deleteQuestion();
});