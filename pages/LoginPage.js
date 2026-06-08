class LoginPage {

    constructor(page) {
        this.page = page;

        this.email = page.locator("//input[@placeholder='Enter your email']");
        this.password = page.locator("//input[@placeholder='Enter your password']");
        this.loginBtn = page.locator("//button[contains(normalize-space(),'Log In')]");

        // Homepage logo after login
        this.homePageLogo = page.locator("//img[contains(@width,'103')]");
    }

    async gotoLogin() {
        await this.page.goto("https://hercules.works/login?next=/");
    }

    async login(username, password) {
        await this.email.fill(username);
        await this.password.fill(password);
        await this.loginBtn.click();
    }

    async verifyHomePageLogo() {
        await this.homePageLogo.waitFor({ state: 'visible' });
    }
}

module.exports = { LoginPage };