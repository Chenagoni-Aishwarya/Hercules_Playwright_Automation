const { expect } = require('@playwright/test');

class SurveyPage {

    constructor(page) {

        this.page = page;

        this.askQuestion =
            page.getByRole('textbox', {
                name: 'Ask Hercules a question'
            });

        this.submitBtn =
            page.getByRole('button', {
                name: 'submit button'
            });

        this.buildBriefBtn =
            page.getByRole('button', {
                name: 'Looks great, build the brief'
            });

        this.createSurveyBtn =
            page.getByRole('button', {
                name: 'Looks great, create the'
            });

        this.surveyCard =
            this.surveyCard = page.getByText('Gen Z: Style, Screens & Spending');
    }

    async createSurvey() {

        await this.askQuestion.fill(
            'create a survey for genz lifestyle'
        );

        await this.submitBtn.click();

        await this.askQuestion.fill(
            `1.map with digital habits and social media fashion and finance
             2.looking to launch new product
             3.no there is no specific target`
        );

        await this.buildBriefBtn.click();

        await this.createSurveyBtn.click();
    }

    async verifySurveyCreated() {

        await expect(
            this.surveyCard
        ).toBeVisible();
    }
}

module.exports = { SurveyPage };