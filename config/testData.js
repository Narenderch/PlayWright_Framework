require('dotenv').config();

const testData = {
    // Login credentials - Update these with valid credentials
    login: {
        validUser: {
            username: process.env.USERNAME || 'test@example.com',
            password: process.env.PASSWORD || 'TestPassword123!'
        },
        invalidUser: {
            username: 'invalid@example.com',
            password: 'WrongPassword123!'
        }
    },

    // Advisor role test data
    advisor: {
        // Sample advisor data for creation
        newAdvisor: {
            firstName: 'Test',
            lastName: 'Advisor',
            email: `test.advisor.${Date.now()}@example.com`,
            phone: '5551234567',
            username: `testadvisor${Date.now()}`,
            password: 'Advisor@123!',
            role: 'Advisor',
            school: '',  // Will be selected from dropdown if available
            district: '', // Will be selected from dropdown if available
            status: 'Active'
        },

        // Multiple advisors for bulk testing
        bulkAdvisors: [
            {
                firstName: 'John',
                lastName: 'Smith',
                email: `john.smith.${Date.now()}@example.com`,
                phone: '5551111111',
                password: 'Advisor@123!'
            },
            {
                firstName: 'Jane',
                lastName: 'Doe',
                email: `jane.doe.${Date.now()}@example.com`,
                phone: '5552222222',
                password: 'Advisor@123!'
            },
            {
                firstName: 'Robert',
                lastName: 'Johnson',
                email: `robert.johnson.${Date.now()}@example.com`,
                phone: '5553333333',
                password: 'Advisor@123!'
            }
        ]
    },

    // URLs
    urls: {
        baseUrl: process.env.BASE_URL || 'https://stage-engage.responsiveed.com',
        loginUrl: '/',
        dashboardUrl: '/dashboard',
        userManagementUrl: '/user-management'
    },

    // Timeouts
    timeouts: {
        short: 5000,
        medium: 10000,
        long: 30000,
        extraLong: 60000
    }
};

// Generate unique advisor data
function generateAdvisorData(prefix = 'Test') {
    const timestamp = Date.now();
    return {
        firstName: `${prefix}`,
        lastName: `Advisor_${timestamp}`,
        email: `${prefix.toLowerCase()}.advisor.${timestamp}@testmail.com`,
        phone: `555${Math.floor(1000000 + Math.random() * 9000000)}`,
        username: `${prefix.toLowerCase()}advisor${timestamp}`,
        password: 'Advisor@123!',
        role: 'Advisor',
        status: 'Active'
    };
}

module.exports = {
    testData,
    generateAdvisorData
};
