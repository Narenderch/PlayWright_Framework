const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const ExcelUtils = require('../utils/ExcelUtils');
const { testData } = require('../config/testData');

let excelUtils;

test.describe('Login Functionality Tests', () => {

    test.beforeAll(async () => {
        excelUtils = new ExcelUtils();
    });

    test.beforeEach(async ({ page }) => {
        const loginPage = new LoginPage(page);
        await loginPage.navigateToLogin();
    });

    test('TC001 - Verify login page is displayed', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const testCaseData = {
            testCaseId: 'TC001',
            testCaseName: 'Verify login page is displayed',
            username: 'N/A',
            password: 'N/A',
            expectedResult: 'Login page displayed'
        };

        try {
            const isDisplayed = await loginPage.isLoginPageDisplayed();
            expect(isDisplayed).toBeTruthy();

            testCaseData.actualResult = 'Login page displayed';
            testCaseData.status = 'PASSED';
        } catch (error) {
            testCaseData.actualResult = 'Login page not displayed';
            testCaseData.status = 'FAILED';
            testCaseData.errorMessage = error.message;
            throw error;
        } finally {
            await excelUtils.writeLoginTestData(testCaseData);
        }
    });

    test('TC002 - Verify login with valid credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const { username, password } = testData.login.validUser;

        const testCaseData = {
            testCaseId: 'TC002',
            testCaseName: 'Verify login with valid credentials',
            username: username,
            password: password,
            expectedResult: 'Login successful'
        };

        try {
            await loginPage.login(username, password);

            // Wait for navigation or check success
            await page.waitForTimeout(3000);

            const isSuccess = await loginPage.isLoginSuccessful();

            if (isSuccess) {
                testCaseData.actualResult = 'Login successful';
                testCaseData.status = 'PASSED';
            } else {
                const errorMsg = await loginPage.getErrorMessage();
                testCaseData.actualResult = 'Login failed';
                testCaseData.status = 'FAILED';
                testCaseData.errorMessage = errorMsg || 'Unknown error';
            }

            expect(isSuccess).toBeTruthy();
        } catch (error) {
            testCaseData.actualResult = 'Login failed';
            testCaseData.status = 'FAILED';
            testCaseData.errorMessage = error.message;
            throw error;
        } finally {
            await excelUtils.writeLoginTestData(testCaseData);
        }
    });

    test('TC003 - Verify login with invalid credentials', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const { username, password } = testData.login.invalidUser;

        const testCaseData = {
            testCaseId: 'TC003',
            testCaseName: 'Verify login with invalid credentials',
            username: username,
            password: password,
            expectedResult: 'Error message displayed'
        };

        try {
            await loginPage.login(username, password);
            await page.waitForTimeout(2000);

            const errorMsg = await loginPage.getErrorMessage();
            const isStillOnLoginPage = await loginPage.isLoginPageDisplayed();

            if (errorMsg || isStillOnLoginPage) {
                testCaseData.actualResult = 'Error message displayed or stayed on login page';
                testCaseData.status = 'PASSED';
                testCaseData.errorMessage = errorMsg || 'Stayed on login page';
            } else {
                testCaseData.actualResult = 'Unexpected behavior';
                testCaseData.status = 'FAILED';
            }

            expect(errorMsg || isStillOnLoginPage).toBeTruthy();
        } catch (error) {
            testCaseData.actualResult = 'Test execution error';
            testCaseData.status = 'FAILED';
            testCaseData.errorMessage = error.message;
            throw error;
        } finally {
            await excelUtils.writeLoginTestData(testCaseData);
        }
    });

    test('TC004 - Verify login with empty username', async ({ page }) => {
        const loginPage = new LoginPage(page);

        const testCaseData = {
            testCaseId: 'TC004',
            testCaseName: 'Verify login with empty username',
            username: '',
            password: 'TestPassword123!',
            expectedResult: 'Validation error displayed'
        };

        try {
            await loginPage.login('', 'TestPassword123!');
            await page.waitForTimeout(2000);

            const errorMsg = await loginPage.getErrorMessage();
            const isStillOnLoginPage = await loginPage.isLoginPageDisplayed();

            testCaseData.actualResult = isStillOnLoginPage ? 'Validation working - stayed on login' : 'Unexpected navigation';
            testCaseData.status = isStillOnLoginPage ? 'PASSED' : 'FAILED';
            testCaseData.errorMessage = errorMsg || '';

            expect(isStillOnLoginPage).toBeTruthy();
        } catch (error) {
            testCaseData.actualResult = 'Test execution error';
            testCaseData.status = 'FAILED';
            testCaseData.errorMessage = error.message;
            throw error;
        } finally {
            await excelUtils.writeLoginTestData(testCaseData);
        }
    });

    test('TC005 - Verify login with empty password', async ({ page }) => {
        const loginPage = new LoginPage(page);

        const testCaseData = {
            testCaseId: 'TC005',
            testCaseName: 'Verify login with empty password',
            username: 'test@example.com',
            password: '',
            expectedResult: 'Validation error displayed'
        };

        try {
            await loginPage.login('test@example.com', '');
            await page.waitForTimeout(2000);

            const errorMsg = await loginPage.getErrorMessage();
            const isStillOnLoginPage = await loginPage.isLoginPageDisplayed();

            testCaseData.actualResult = isStillOnLoginPage ? 'Validation working - stayed on login' : 'Unexpected navigation';
            testCaseData.status = isStillOnLoginPage ? 'PASSED' : 'FAILED';
            testCaseData.errorMessage = errorMsg || '';

            expect(isStillOnLoginPage).toBeTruthy();
        } catch (error) {
            testCaseData.actualResult = 'Test execution error';
            testCaseData.status = 'FAILED';
            testCaseData.errorMessage = error.message;
            throw error;
        } finally {
            await excelUtils.writeLoginTestData(testCaseData);
        }
    });
});
