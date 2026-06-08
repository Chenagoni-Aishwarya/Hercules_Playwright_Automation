class QuestionsPage {

    constructor(page) {

        this.page = page;

        this.editManuallyBtn =
            page.getByText('Edit Manually');

        this.addChoiceBtn =
            page.getByRole('button', {
                name: 'Add Choice upload'
            });

        this.editSurveyBtn =
            page.getByRole('button', {
                name: 'Edit Survey'
            });

        this.choiceTextBox =
            page.getByRole('textbox', {
                name: 'Add Choice'
            }).nth(4);

        this.deleteChoiceBtn =
            page.getByRole('button', {
                name: 'delete-choice-image'
            }).nth(4);
    }

    async addQuestion() {

        await this.editManuallyBtn.click();

        await this.addChoiceBtn.click();
    }

    async editQuestion() {

        await this.editSurveyBtn.click();

        await this.choiceTextBox.fill(
            'over 7 hours'
        );
    }

    async deleteQuestion() {

        await this.deleteChoiceBtn.click();
    }
}

module.exports = { QuestionsPage };