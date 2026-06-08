const { expect } = require('@playwright/test');

class Survey {

    constructor(page) {
        this.page = page;

        this.chatInput = "//textarea[@autocapitalize='off']";

        this.surveyModel = "//div[@class='flex flex-wrap']";

        this.surveyGeneratedText =
            "//h1[contains(text(),'Strategic Research Framework')]";
    }

    async verifySurveyModel() {

        await expect(
            this.page.locator(this.surveyModel)
        ).toBeVisible({ timeout: 10000 });

        console.log("Survey Model is visible");
    }

    async createSurvey() {

        await expect(
            this.page.locator(this.chatInput)
        ).toBeVisible();

        await this.page.locator(this.chatInput)
            .fill("Create a survey Women Empowerment");

        await this.page.keyboard.press('Enter');

        await expect(
            this.page.locator(this.surveyGeneratedText)
        ).toBeVisible({ timeout: 60000 });

        console.log("Survey created successfully");
    }
}

module.exports = { Survey };