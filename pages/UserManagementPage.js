const BasePage = require('./BasePage');

class UserManagementPage extends BasePage {
    constructor(page) {
        super(page);

        // Navigation locators
        this.userManagementMenu = 'a:has-text("User Management"), a:has-text("Users"), [href*="user"], [href*="management"]';
        this.addUserButton = 'button:has-text("Add User"), button:has-text("Create User"), button:has-text("New User"), a:has-text("Add User")';

        // Form locators for Advisor role creation
        this.firstNameInput = 'input[name="firstName"], input[name="first_name"], #firstName, #first_name, input[placeholder*="First"]';
        this.lastNameInput = 'input[name="lastName"], input[name="last_name"], #lastName, #last_name, input[placeholder*="Last"]';
        this.emailInput = 'input[name="email"], input[type="email"], #email, input[placeholder*="Email"]';
        this.phoneInput = 'input[name="phone"], input[type="tel"], #phone, input[placeholder*="Phone"]';
        this.roleDropdown = 'select[name="role"], #role, [name="roleId"], select[name="roleId"]';
        this.advisorRoleOption = 'option:has-text("Advisor"), option[value*="advisor"]';
        this.statusDropdown = 'select[name="status"], #status';
        this.passwordInput = 'input[name="password"], #password, input[placeholder*="Password"]';
        this.confirmPasswordInput = 'input[name="confirmPassword"], input[name="confirm_password"], #confirmPassword';

        // Additional fields that might be required
        this.usernameInput = 'input[name="username"], #username, input[placeholder*="Username"]';
        this.departmentDropdown = 'select[name="department"], #department';
        this.schoolDropdown = 'select[name="school"], select[name="schoolId"], #school';
        this.districtDropdown = 'select[name="district"], select[name="districtId"], #district';

        // Action buttons
        this.saveButton = 'button:has-text("Save"), button:has-text("Create"), button:has-text("Submit"), button[type="submit"]';
        this.cancelButton = 'button:has-text("Cancel"), a:has-text("Cancel")';

        // Success/Error messages
        this.successMessage = '.success-message, .alert-success, [class*="success"], .toast-success';
        this.errorMessage = '.error-message, .alert-danger, .error, [class*="error"]';

        // Table locators
        this.userTable = 'table, .user-table, .data-table';
        this.userTableRows = 'table tbody tr, .user-table tbody tr';
    }

    async navigateToUserManagement() {
        // Try multiple navigation approaches
        try {
            await this.page.locator(this.userManagementMenu).first().click();
            await this.waitForPageLoad();
        } catch (e) {
            // Try direct URL navigation
            await this.navigate('/user-management');
            await this.waitForPageLoad();
        }
    }

    async clickAddUser() {
        await this.page.locator(this.addUserButton).first().waitFor({ state: 'visible', timeout: 30000 });
        await this.page.locator(this.addUserButton).first().click();
        await this.waitForTimeout(2000);
    }

    async fillAdvisorDetails(advisorData) {
        // Fill first name
        if (advisorData.firstName) {
            try {
                await this.page.locator(this.firstNameInput).first().waitFor({ state: 'visible', timeout: 10000 });
                await this.page.locator(this.firstNameInput).first().fill(advisorData.firstName);
            } catch (e) {
                console.log('First name field not found or not required');
            }
        }

        // Fill last name
        if (advisorData.lastName) {
            try {
                await this.page.locator(this.lastNameInput).first().fill(advisorData.lastName);
            } catch (e) {
                console.log('Last name field not found or not required');
            }
        }

        // Fill email
        if (advisorData.email) {
            try {
                await this.page.locator(this.emailInput).first().fill(advisorData.email);
            } catch (e) {
                console.log('Email field not found or not required');
            }
        }

        // Fill phone
        if (advisorData.phone) {
            try {
                await this.page.locator(this.phoneInput).first().fill(advisorData.phone);
            } catch (e) {
                console.log('Phone field not found or not required');
            }
        }

        // Fill username if exists
        if (advisorData.username) {
            try {
                await this.page.locator(this.usernameInput).first().fill(advisorData.username);
            } catch (e) {
                console.log('Username field not found or not required');
            }
        }

        // Select role as Advisor
        try {
            const roleSelect = this.page.locator(this.roleDropdown).first();
            if (await roleSelect.isVisible()) {
                await roleSelect.selectOption({ label: 'Advisor' });
            }
        } catch (e) {
            // Try clicking on role dropdown and selecting Advisor
            try {
                await this.page.locator(this.roleDropdown).first().click();
                await this.page.locator(this.advisorRoleOption).first().click();
            } catch (err) {
                console.log('Role selection not available or different method needed');
            }
        }

        // Fill password if required
        if (advisorData.password) {
            try {
                await this.page.locator(this.passwordInput).first().fill(advisorData.password);
            } catch (e) {
                console.log('Password field not found');
            }
        }

        // Fill confirm password if exists
        if (advisorData.password) {
            try {
                await this.page.locator(this.confirmPasswordInput).first().fill(advisorData.password);
            } catch (e) {
                console.log('Confirm password field not found');
            }
        }

        // Select school if dropdown exists
        if (advisorData.school) {
            try {
                await this.page.locator(this.schoolDropdown).first().selectOption({ label: advisorData.school });
            } catch (e) {
                console.log('School dropdown not found or not required');
            }
        }

        // Select district if dropdown exists
        if (advisorData.district) {
            try {
                await this.page.locator(this.districtDropdown).first().selectOption({ label: advisorData.district });
            } catch (e) {
                console.log('District dropdown not found or not required');
            }
        }
    }

    async clickSave() {
        await this.page.locator(this.saveButton).first().click();
        await this.waitForTimeout(3000);
    }

    async createAdvisor(advisorData) {
        await this.clickAddUser();
        await this.fillAdvisorDetails(advisorData);
        await this.clickSave();
    }

    async getSuccessMessage() {
        try {
            await this.page.locator(this.successMessage).first().waitFor({ state: 'visible', timeout: 10000 });
            return await this.page.locator(this.successMessage).first().textContent();
        } catch (e) {
            return null;
        }
    }

    async getErrorMessage() {
        try {
            await this.page.locator(this.errorMessage).first().waitFor({ state: 'visible', timeout: 5000 });
            return await this.page.locator(this.errorMessage).first().textContent();
        } catch (e) {
            return null;
        }
    }

    async isUserCreated(email) {
        try {
            await this.page.locator(`text=${email}`).waitFor({ state: 'visible', timeout: 10000 });
            return true;
        } catch (e) {
            return false;
        }
    }

    async getUserCount() {
        try {
            const rows = await this.page.locator(this.userTableRows).count();
            return rows;
        } catch (e) {
            return 0;
        }
    }
}

module.exports = UserManagementPage;
