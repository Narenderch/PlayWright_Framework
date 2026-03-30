class BasePage {
    constructor(page) {
        this.page = page;
    }

    async navigate(url) {
        await this.page.goto(url);
    }

    async waitForPageLoad() {
        await this.page.waitForLoadState('networkidle');
    }

    async click(locator) {
        await this.page.locator(locator).click();
    }

    async fill(locator, text) {
        await this.page.locator(locator).fill(text);
    }

    async getText(locator) {
        return await this.page.locator(locator).textContent();
    }

    async isVisible(locator) {
        return await this.page.locator(locator).isVisible();
    }

    async waitForElement(locator, timeout = 30000) {
        await this.page.locator(locator).waitFor({ state: 'visible', timeout });
    }

    async selectOption(locator, value) {
        await this.page.locator(locator).selectOption(value);
    }

    async getInputValue(locator) {
        return await this.page.locator(locator).inputValue();
    }

    async waitForTimeout(ms) {
        await this.page.waitForTimeout(ms);
    }

    async screenshot(name) {
        await this.page.screenshot({ path: `reports/screenshots/${name}.png` });
    }
}

module.exports = BasePage;
