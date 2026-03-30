# Playwright Automation Framework

Automation framework for testing ResponsiveEd Engage Application using Playwright with JavaScript.

## Project Structure

```
playwright-automation-framework/
├── config/
│   └── testData.js          # Test data configuration
├── data/
│   └── test-data.xlsx       # Excel file for storing test results (auto-generated)
├── pages/
│   ├── BasePage.js          # Base page with common methods
│   ├── LoginPage.js         # Login page object
│   ├── UserManagementPage.js # User management page object
│   └── index.js             # Page exports
├── reports/
│   ├── html-report/         # Playwright HTML reports
│   └── screenshots/         # Test screenshots
├── tests/
│   ├── login.spec.js        # Login functionality tests
│   └── userManagement.spec.js # User management tests
├── utils/
│   └── ExcelUtils.js        # Excel read/write utilities
├── .env                     # Environment variables
├── package.json             # Dependencies and scripts
└── playwright.config.js     # Playwright configuration
```

## Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

3. **Configure credentials:**
   Update `.env` file with valid login credentials:
   ```
   USERNAME=your_email@example.com
   PASSWORD=your_password
   ```

## Running Tests

### Run all tests:
```bash
npm test
```

### Run login tests only:
```bash
npm run test:login
```

### Run user management tests only:
```bash
npm run test:user-management
```

### Run tests with browser visible:
```bash
npm run test:headed
```

### Run tests in debug mode:
```bash
npm run test:debug
```

### View test report:
```bash
npm run report
```

## Test Scenarios

### Login Tests (login.spec.js)
- TC001: Verify login page is displayed
- TC002: Verify login with valid credentials
- TC003: Verify login with invalid credentials
- TC004: Verify login with empty username
- TC005: Verify login with empty password

### User Management Tests (userManagement.spec.js)
- TC_UM_001: Navigate to User Management page
- TC_UM_002: Create new Advisor with required fields
- TC_UM_003: Create multiple Advisors
- TC_UM_004: Verify Advisor role selection
- TC_UM_005: Create Advisor with all fields

## Excel Data Storage

Test data is automatically saved to `data/test-data.xlsx` with the following sheets:
- **LoginTestData**: Login test execution results
- **AdvisorData**: Created advisor details and test results
- **TestExecutionSummary**: Overall test execution summary

## Configuration

Edit `playwright.config.js` to modify:
- Base URL
- Browser settings
- Timeouts
- Screenshot/video settings
- Report output location

## Notes

- Update locators in page objects if the application UI changes
- Ensure valid credentials are configured before running tests
- Screenshots are captured on test failures
- HTML reports are generated after each test run
