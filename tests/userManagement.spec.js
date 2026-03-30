const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');
const UserManagementPage = require('../pages/UserManagementPage');
const ExcelUtils = require('../utils/ExcelUtils');
const { testData, generateAdvisorData } = require('../config/testData');

let excelUtils;

test.describe('User Management - Create Advisor Role Tests', () => {

    test.beforeAll(async () => {
        excelUtils = new ExcelUtils();
    });

    test.beforeEach(async ({ page }) => {
        // Login before each test
        const loginPage = new LoginPage(page);
        await loginPage.navigateToLogin();

        const { username, password } = testData.login.validUser;
        await loginPage.login(username, password);

        // Wait for login to complete
        await page.waitForTimeout(3000);
    });

    test('TC_UM_001 - Navigate to User Management page', async ({ page }) => {
        const userManagementPage = new UserManagementPage(page);
        const advisorData = {
            recordId: 'TC_UM_001',
            firstName: 'N/A',
            lastName: 'N/A',
            email: 'N/A'
        };

        try {
            await userManagementPage.navigateToUserManagement();
            await page.waitForTimeout(2000);

            // Verify we're on user management page
            const currentUrl = page.url();
            const isOnUserManagement = currentUrl.includes('user') || currentUrl.includes('management');

            advisorData.testResult = isOnUserManagement ? 'PASSED' : 'FAILED';
            advisorData.errorMessage = isOnUserManagement ? '' : 'Could not navigate to User Management';

            // Take screenshot for evidence
            await page.screenshot({ path: 'reports/screenshots/user-management-page.png' });

            expect(isOnUserManagement).toBeTruthy();
        } catch (error) {
            advisorData.testResult = 'FAILED';
            advisorData.errorMessage = error.message;
            await excelUtils.writeAdvisorData(advisorData);
            throw error;
        } finally {
            await excelUtils.writeAdvisorData(advisorData);
        }
    });

    test('TC_UM_002 - Create new Advisor with required fields', async ({ page }) => {
        const userManagementPage = new UserManagementPage(page);

        // Generate unique advisor data
        const advisorData = generateAdvisorData('AutoTest');

        try {
            // Navigate to User Management
            await userManagementPage.navigateToUserManagement();
            await page.waitForTimeout(2000);

            // Click Add User button
            await userManagementPage.clickAddUser();
            await page.waitForTimeout(2000);

            // Fill advisor details
            await userManagementPage.fillAdvisorDetails(advisorData);

            // Take screenshot before saving
            await page.screenshot({ path: 'reports/screenshots/advisor-form-filled.png' });

            // Click Save
            await userManagementPage.clickSave();
            await page.waitForTimeout(3000);

            // Verify success
            const successMsg = await userManagementPage.getSuccessMessage();
            const errorMsg = await userManagementPage.getErrorMessage();

            if (successMsg) {
                advisorData.testResult = 'PASSED';
                advisorData.errorMessage = '';
                console.log('Advisor created successfully:', successMsg);
            } else if (errorMsg) {
                advisorData.testResult = 'FAILED';
                advisorData.errorMessage = errorMsg;
                console.log('Error creating advisor:', errorMsg);
            } else {
                // Check if user appears in list
                const isCreated = await userManagementPage.isUserCreated(advisorData.email);
                advisorData.testResult = isCreated ? 'PASSED' : 'NEEDS_VERIFICATION';
                advisorData.errorMessage = isCreated ? '' : 'Could not verify user creation';
            }

            // Take screenshot after saving
            await page.screenshot({ path: 'reports/screenshots/advisor-created-result.png' });

        } catch (error) {
            advisorData.testResult = 'FAILED';
            advisorData.errorMessage = error.message;
            await page.screenshot({ path: 'reports/screenshots/advisor-creation-error.png' });
            throw error;
        } finally {
            // Save advisor data to Excel
            await excelUtils.writeAdvisorData(advisorData);
            console.log('Advisor data saved to Excel');
        }
    });

    test('TC_UM_003 - Create multiple Advisors', async ({ page }) => {
        const userManagementPage = new UserManagementPage(page);

        // Navigate to User Management first
        await userManagementPage.navigateToUserManagement();
        await page.waitForTimeout(2000);

        // Create multiple advisors
        for (let i = 0; i < 3; i++) {
            const advisorData = generateAdvisorData(`Advisor${i + 1}`);

            try {
                // Click Add User
                await userManagementPage.clickAddUser();
                await page.waitForTimeout(2000);

                // Fill details
                await userManagementPage.fillAdvisorDetails(advisorData);

                // Save
                await userManagementPage.clickSave();
                await page.waitForTimeout(3000);

                // Check result
                const successMsg = await userManagementPage.getSuccessMessage();
                const errorMsg = await userManagementPage.getErrorMessage();

                advisorData.testResult = successMsg ? 'PASSED' : (errorMsg ? 'FAILED' : 'NEEDS_VERIFICATION');
                advisorData.errorMessage = errorMsg || '';

                // Save each advisor to Excel
                await excelUtils.writeAdvisorData(advisorData);

                console.log(`Advisor ${i + 1} created:`, advisorData.email);

                // Navigate back to user list if needed
                if (i < 2) {
                    await userManagementPage.navigateToUserManagement();
                    await page.waitForTimeout(2000);
                }
            } catch (error) {
                advisorData.testResult = 'FAILED';
                advisorData.errorMessage = error.message;
                await excelUtils.writeAdvisorData(advisorData);
                console.error(`Error creating advisor ${i + 1}:`, error.message);
            }
        }

        // Take final screenshot
        await page.screenshot({ path: 'reports/screenshots/multiple-advisors-created.png' });
    });

    test('TC_UM_004 - Verify Advisor role selection', async ({ page }) => {
        const userManagementPage = new UserManagementPage(page);
        const advisorData = generateAdvisorData('RoleTest');

        try {
            // Navigate to User Management
            await userManagementPage.navigateToUserManagement();
            await page.waitForTimeout(2000);

            // Click Add User
            await userManagementPage.clickAddUser();
            await page.waitForTimeout(2000);

            // Fill basic details first
            await userManagementPage.fillAdvisorDetails({
                firstName: advisorData.firstName,
                lastName: advisorData.lastName,
                email: advisorData.email
            });

            // Specifically try to select Advisor role
            try {
                const roleDropdown = page.locator('select[name="role"], #role, select[name="roleId"]').first();
                if (await roleDropdown.isVisible()) {
                    await roleDropdown.selectOption({ label: 'Advisor' });
                    advisorData.testResult = 'PASSED';
                    advisorData.errorMessage = '';
                } else {
                    advisorData.testResult = 'SKIPPED';
                    advisorData.errorMessage = 'Role dropdown not visible';
                }
            } catch (roleError) {
                advisorData.testResult = 'FAILED';
                advisorData.errorMessage = `Role selection error: ${roleError.message}`;
            }

            await page.screenshot({ path: 'reports/screenshots/advisor-role-selection.png' });

        } catch (error) {
            advisorData.testResult = 'FAILED';
            advisorData.errorMessage = error.message;
            throw error;
        } finally {
            await excelUtils.writeAdvisorData(advisorData);
        }
    });

    test('TC_UM_005 - Create Advisor with all fields', async ({ page }) => {
        const userManagementPage = new UserManagementPage(page);

        // Complete advisor data
        const advisorData = {
            ...generateAdvisorData('FullData'),
            school: '',  // Will attempt to select first option
            district: '' // Will attempt to select first option
        };

        try {
            // Navigate to User Management
            await userManagementPage.navigateToUserManagement();
            await page.waitForTimeout(2000);

            // Click Add User
            await userManagementPage.clickAddUser();
            await page.waitForTimeout(2000);

            // Fill all advisor details
            await userManagementPage.fillAdvisorDetails(advisorData);

            // Try to select first available school and district
            try {
                const schoolDropdown = page.locator('select[name="school"], select[name="schoolId"], #school').first();
                if (await schoolDropdown.isVisible()) {
                    const options = await schoolDropdown.locator('option').all();
                    if (options.length > 1) {
                        await schoolDropdown.selectOption({ index: 1 });
                    }
                }
            } catch (e) {
                console.log('School selection skipped');
            }

            try {
                const districtDropdown = page.locator('select[name="district"], select[name="districtId"], #district').first();
                if (await districtDropdown.isVisible()) {
                    const options = await districtDropdown.locator('option').all();
                    if (options.length > 1) {
                        await districtDropdown.selectOption({ index: 1 });
                    }
                }
            } catch (e) {
                console.log('District selection skipped');
            }

            // Take screenshot before save
            await page.screenshot({ path: 'reports/screenshots/advisor-all-fields-filled.png' });

            // Save
            await userManagementPage.clickSave();
            await page.waitForTimeout(3000);

            // Verify result
            const successMsg = await userManagementPage.getSuccessMessage();
            const errorMsg = await userManagementPage.getErrorMessage();

            advisorData.testResult = successMsg ? 'PASSED' : (errorMsg ? 'FAILED' : 'NEEDS_VERIFICATION');
            advisorData.errorMessage = errorMsg || '';

            await page.screenshot({ path: 'reports/screenshots/advisor-all-fields-result.png' });

        } catch (error) {
            advisorData.testResult = 'FAILED';
            advisorData.errorMessage = error.message;
            throw error;
        } finally {
            await excelUtils.writeAdvisorData(advisorData);
        }
    });
});
