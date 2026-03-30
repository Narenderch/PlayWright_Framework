const ExcelJS = require('exceljs');
const path = require('path');
const fs = require('fs');

class ExcelUtils {
    constructor(filePath) {
        this.filePath = filePath || path.join(__dirname, '../data/test-data.xlsx');
        this.workbook = new ExcelJS.Workbook();
    }

    async initializeWorkbook() {
        const dir = path.dirname(this.filePath);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }

        if (fs.existsSync(this.filePath)) {
            await this.workbook.xlsx.readFile(this.filePath);
        }
    }

    async createSheet(sheetName) {
        await this.initializeWorkbook();

        let worksheet = this.workbook.getWorksheet(sheetName);
        if (!worksheet) {
            worksheet = this.workbook.addWorksheet(sheetName);
        }
        return worksheet;
    }

    async writeLoginTestData(testData) {
        await this.initializeWorkbook();

        let worksheet = this.workbook.getWorksheet('LoginTestData');
        if (!worksheet) {
            worksheet = this.workbook.addWorksheet('LoginTestData');
            // Add headers
            worksheet.columns = [
                { header: 'Test Case ID', key: 'testCaseId', width: 15 },
                { header: 'Test Case Name', key: 'testCaseName', width: 30 },
                { header: 'Username', key: 'username', width: 30 },
                { header: 'Password', key: 'password', width: 20 },
                { header: 'Expected Result', key: 'expectedResult', width: 20 },
                { header: 'Actual Result', key: 'actualResult', width: 20 },
                { header: 'Status', key: 'status', width: 15 },
                { header: 'Execution Date', key: 'executionDate', width: 20 },
                { header: 'Error Message', key: 'errorMessage', width: 40 }
            ];

            // Style headers
            worksheet.getRow(1).font = { bold: true };
            worksheet.getRow(1).fill = {
                type: 'pattern',
                pattern: 'solid',
                fgColor: { argb: 'FF4472C4' }
            };
            worksheet.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };
        }

        // Add test data row
        worksheet.addRow({
            testCaseId: testData.testCaseId || `TC_LOGIN_${Date.now()}`,
            testCaseName: testData.testCaseName || 'Login Test',
            username: testData.username,
            password: testData.password ? '********' : '',
            expectedResult: testData.expectedResult || 'Login Successful',
            actualResult: testData.actualResult || '',
            status: testData.status || 'Pending',
            executionDate: new Date().toISOString(),
            errorMessage: testData.errorMessage || ''
        });

        await this.workbook.xlsx.writeFile(this.filePath);
        console.log(`Login test data saved to: ${this.filePath}`);
    }

    async writeAdvisorData(advisorData) {
        await this.initializeWorkbook();

        let worksheet = this.workbook.getWorksheet('AdvisorData');
        if (!worksheet) {
            worksheet = this.workbook.addWorksheet('AdvisorData');
            // Add headers
            worksheet.columns = [
                { header: 'Record ID', key: 'recordId', width: 15 },
                { header: 'First Name', key: 'firstName', width: 20 },
                { header: 'Last Name', key: 'lastName', width: 20 },
                { header: 'Email', key: 'email', width: 35 },
                { header: 'Phone', key: 'phone', width: 20 },
                { header: 'Username', key: 'username', width: 25 },
                { header: 'Role', key: 'role', width: 15 },
                { header: 'School', key: 'school', width: 25 },
                { header: 'District', key: 'district', width: 25 },
                { header: 'Status', key: 'status', width: 15 },
                { header: 'Created Date', key: 'createdDate', width: 20 },
                { header: 'Test Result', key: 'testResult', width: 15 },
                { header: 'Error Message', key: 'errorMessage', width: 40 }
            ];

            // Style headers
            worksheet.getRow(1).font = { bold: true };
            worksheet.getRow(1).fill = {
                type: 'pattern',
                pattern: 'solid',
                fgColor: { argb: 'FF70AD47' }
            };
            worksheet.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };
        }

        // Add advisor data row
        worksheet.addRow({
            recordId: advisorData.recordId || `ADV_${Date.now()}`,
            firstName: advisorData.firstName,
            lastName: advisorData.lastName,
            email: advisorData.email,
            phone: advisorData.phone || '',
            username: advisorData.username || '',
            role: 'Advisor',
            school: advisorData.school || '',
            district: advisorData.district || '',
            status: advisorData.status || 'Active',
            createdDate: new Date().toISOString(),
            testResult: advisorData.testResult || 'Pending',
            errorMessage: advisorData.errorMessage || ''
        });

        await this.workbook.xlsx.writeFile(this.filePath);
        console.log(`Advisor data saved to: ${this.filePath}`);
    }

    async writeTestExecutionSummary(summaryData) {
        await this.initializeWorkbook();

        let worksheet = this.workbook.getWorksheet('TestExecutionSummary');
        if (!worksheet) {
            worksheet = this.workbook.addWorksheet('TestExecutionSummary');
            // Add headers
            worksheet.columns = [
                { header: 'Execution ID', key: 'executionId', width: 20 },
                { header: 'Test Suite', key: 'testSuite', width: 25 },
                { header: 'Total Tests', key: 'totalTests', width: 15 },
                { header: 'Passed', key: 'passed', width: 12 },
                { header: 'Failed', key: 'failed', width: 12 },
                { header: 'Skipped', key: 'skipped', width: 12 },
                { header: 'Start Time', key: 'startTime', width: 22 },
                { header: 'End Time', key: 'endTime', width: 22 },
                { header: 'Duration (ms)', key: 'duration', width: 15 },
                { header: 'Environment', key: 'environment', width: 20 }
            ];

            // Style headers
            worksheet.getRow(1).font = { bold: true };
            worksheet.getRow(1).fill = {
                type: 'pattern',
                pattern: 'solid',
                fgColor: { argb: 'FFED7D31' }
            };
            worksheet.getRow(1).font = { bold: true, color: { argb: 'FFFFFFFF' } };
        }

        // Add summary row
        worksheet.addRow({
            executionId: summaryData.executionId || `EXEC_${Date.now()}`,
            testSuite: summaryData.testSuite || 'Full Suite',
            totalTests: summaryData.totalTests || 0,
            passed: summaryData.passed || 0,
            failed: summaryData.failed || 0,
            skipped: summaryData.skipped || 0,
            startTime: summaryData.startTime || new Date().toISOString(),
            endTime: summaryData.endTime || new Date().toISOString(),
            duration: summaryData.duration || 0,
            environment: summaryData.environment || 'Stage'
        });

        await this.workbook.xlsx.writeFile(this.filePath);
        console.log(`Test execution summary saved to: ${this.filePath}`);
    }

    async readTestData(sheetName) {
        await this.initializeWorkbook();

        const worksheet = this.workbook.getWorksheet(sheetName);
        if (!worksheet) {
            console.log(`Worksheet ${sheetName} not found`);
            return [];
        }

        const data = [];
        const headers = [];

        worksheet.eachRow((row, rowNumber) => {
            if (rowNumber === 1) {
                row.eachCell((cell) => {
                    headers.push(cell.value);
                });
            } else {
                const rowData = {};
                row.eachCell((cell, colNumber) => {
                    rowData[headers[colNumber - 1]] = cell.value;
                });
                data.push(rowData);
            }
        });

        return data;
    }

    async updateTestResult(sheetName, recordId, result, errorMessage = '') {
        await this.initializeWorkbook();

        const worksheet = this.workbook.getWorksheet(sheetName);
        if (!worksheet) {
            console.log(`Worksheet ${sheetName} not found`);
            return false;
        }

        let updated = false;
        worksheet.eachRow((row, rowNumber) => {
            if (rowNumber > 1) {
                const idCell = row.getCell(1);
                if (idCell.value === recordId) {
                    // Find status/result column and update
                    const statusCol = worksheet.getColumn('status') || worksheet.getColumn('testResult');
                    if (statusCol) {
                        row.getCell(statusCol.number).value = result;
                    }
                    const errorCol = worksheet.getColumn('errorMessage');
                    if (errorCol) {
                        row.getCell(errorCol.number).value = errorMessage;
                    }
                    updated = true;
                }
            }
        });

        if (updated) {
            await this.workbook.xlsx.writeFile(this.filePath);
            console.log(`Updated record ${recordId} with result: ${result}`);
        }

        return updated;
    }

    getFilePath() {
        return this.filePath;
    }
}

module.exports = ExcelUtils;
