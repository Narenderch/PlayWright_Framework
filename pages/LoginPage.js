const BasePage = require('./BasePage');

class LoginPage extends BasePage {
    constructor(page) {
        super(page);

        // Login page locators
        this.usernameInput = 'input[name="username"], input[type="email"], #username, #email';
        this.passwordInput = 'input[name="password"], input[type="password"], #password';
        this.loginButton = 'button[type="submit"], input[type="submit"], button:has-text("Login"), button:has-text("Sign In"), button:has-text("Log In")';
        this.errorMessage = '.error-message, .alert-danger, .error, [class*="error"]';
        this.forgotPasswordLink = 'a:has-text("Forgot"), a:has-text("forgot")';
    }

    async navigateToLogin() {
        await this.navigate('/');
        await this.waitForPageLoad();
    }

    async enterUsername(username) {
        await this.page.locator(this.usernameInput).first().waitFor({ state: 'visible', timeout: 30000 });
        await this.page.locator(this.usernameInput).first().fill(username);
    }

    async enterPassword(password) {
        await this.page.locator(this.passwordInput).first().waitFor({ state: 'visible', timeout: 30000 });
        await this.page.locator(this.passwordInput).first().fill(password);
    }

    async clickLoginButton() {
        await this.page.locator(this.loginButton).first().click();
    }

    async login(username, password) {
        await this.enterUsername(username);
        await this.enterPassword(password);
        await this.clickLoginButton();
        await this.waitForTimeout(3000);
    }

    async getErrorMessage() {
        try {
            await this.page.locator(this.errorMessage).first().waitFor({ state: 'visible', timeout: 5000 });
            return await this.page.locator(this.errorMessage).first().textContent();
        } catch (e) {
            return null;
        }
    }

    async isLoginSuccessful() {
        try {
            // Wait for URL change or dashboard elements
            await this.page.waitForURL('**/dashboard**', { timeout: 10000 });
            return true;
        } catch (e) {
            // Check if we're no longer on login page
            const currentUrl = this.page.url();
            return !currentUrl.includes('login') && currentUrl !== 'https://stage-engage.responsiveed.com/';
        }
    }

    async isLoginPageDisplayed() {
        try {
            await this.page.locator(this.usernameInput).first().waitFor({ state: 'visible', timeout: 10000 });
            return true;
        } catch (e) {
            return false;
        }
    }
}

module.exports = LoginPage;
