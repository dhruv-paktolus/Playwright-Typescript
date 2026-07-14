import { test, expect } from '@playwright/test';
import { LoginPage } from "../pages/LoginPage";
import { healthPage } from "../pages/healthPage";
import { readCSV } from '../utils/csvUtils';
import {
    validateCSVNotEmpty,
    validateRowExists,
    validateHeaders,
    validateColumnValue
} from '../utils/csvValidation';
import { captureScreenshot } from '../utils/screenshotUtils';


test('Health Page', async ({ page }) => {

    console.log("====================================");
    console.log("HEALTH PAGE TEST STARTED");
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

    // Open Detail Report
    const projectHealth = new healthPage(page);

    await projectHealth.openProject();

    await page.waitForTimeout(6000);

    await projectHealth.selectClientFilter('BI Tool');

    console.log('Selecting Client Filter');

    await page.waitForTimeout(3000);

    await projectHealth.selectProjects('Other - PK BI Tool');

    await projectHealth.selectBillingFilter('Hourly');

    await projectHealth.selectCSMFilter('Danyelle Ellett');

    await page.waitForTimeout(3000);

    await projectHealth.selectIndustry('Financial Services');

    await page.waitForTimeout(1000);

    await projectHealth.selectProjectType('General Marketing Project');

    await page.waitForTimeout(1000);

    await projectHealth.selectServiceLine('DevOps');

    await page.waitForTimeout(2000);

    // Download CSV
    const hoursFilePath = await projectHealth.downloadhealthReport();

    const hoursRows = await readCSV(hoursFilePath);

    // Basic Validation
    validateRowExists(hoursRows);

    validateCSVNotEmpty(hoursRows);

    // Header Validation
    validateHeaders(hoursRows, [
        "Client Name",
        "Project Name",
        "Billing Type",
        "CSM",
        "Total Allocated Hours",
        "Monthly Allocated Hours",
        "Billable Hours",
        "Non - Billable Hours",
        "Adjusted FTE Hours",
        "Remaining Hours",
        "Remaining Hours %",
        "Status",
        "Industry Type",
        "Service Line",
        "Project Type",
        "Industry Type",
    ]);

    // Data Validation
    validateColumnValue(
        hoursRows,
        "Project Name",
        "Other - PK BI Tool"
    );

    console.log(Object.keys(hoursRows[0]));



    await captureScreenshot(
        page,
        "healthPage"
    );


    console.log("====================================");
    console.log("HEALTH PAGE TEST COMPLETED");
    console.log("====================================");
});
