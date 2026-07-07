import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { fteReport } from '../pages/fteReport';
import { expect } from '@playwright/test';
import path from 'path';
import { readCSV } from '../utils/csvUtils';
import {
    validateCSVNotEmpty,
    validateRowExists,
    validateHeaders,
    validateColumnValue
} from '../utils/csvValidation';

import { captureScreenshot } from '../utils/screenshotUtils';

test('FTE Report', async ({ page }) => {

    console.log("====================================");
    console.log("FTE REPORT TEST STARTED");
    console.log("====================================");

    // Login
    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
        process.env.EMAIL!,
        process.env.PASSWORD!
    );

    await page.waitForLoadState('networkidle');

    console.log("Login Successful");
    console.log("Current URL:", page.url());

    // Open FTE Report
    const fteReportPage = new fteReport(page);

    await fteReportPage.openReport();

    // Date Filter
    await fteReportPage.selectDateFilter();

    // Username Filter
    await fteReportPage.clearUserFilter();

    console.log('User Filter Cleared');

    await page.waitForTimeout(3000);

    await fteReportPage.selectUser("Dhruv Jawkhedkar");

    console.log('Selected User : Dhruv Jawkhedkar');

    await page.waitForTimeout(3000);

    await fteReportPage.selectProjects('Other - PK BI Tool');

    console.log('Selecting Project Filter');

    await page.waitForTimeout(3000);

    // Assertion
    await expect(page).toHaveURL(/report/);

    console.log('Current URL :', page.url());


    // Download CSV
    const hoursFilePath = await fteReportPage.downloadFTEReport();

    const hoursRows = await readCSV(hoursFilePath);

    // Basic Validation
    validateRowExists(hoursRows);

    validateCSVNotEmpty(hoursRows);

    // Header Validation
    validateHeaders(hoursRows, [
        "S#",
        "Email",
        "QB Project Name",
        "Client Name",
        "Project",
        "Billable Hours",
        "Non Billable Hours",
        "FTE",
        "Billable Hours",
        "Adjusted FTE Hours"
    ]);

    // Data Validation
    validateColumnValue(
        hoursRows,
        "Project",
        "Other - PK BI Tool"
    );

    console.log(Object.keys(hoursRows[0]));

    await captureScreenshot(
        page,
        "fteReport"
    );


    console.log("====================================");
    console.log("FTE REPORT TEST COMPLETED");
    console.log("====================================");

});