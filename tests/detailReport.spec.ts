import { test, expect } from '@playwright/test';
import { LoginPage } from "../pages/LoginPage";
import { detailReport } from "../pages/detailReport";
import { readCSV } from '../utils/csvUtils';
import {
    validateCSVNotEmpty,
    validateRowExists,
    validateHeaders,
    validateColumnValue
} from '../utils/csvValidation';
import { captureScreenshot } from '../utils/screenshotUtils';



test('Detail Report', async ({ page }) => {

    console.log("====================================");
    console.log("DETAIL REPORT TEST STARTED");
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
    const detailReportPage = new detailReport(page);

    await detailReportPage.openReport();

    await page.waitForTimeout(6000);

    await detailReportPage.selectDateFilter();

    await page.waitForTimeout(2000);

    await detailReportPage.selectClientFilter('BI Tool');

    console.log('Selecting Client Filter');

    await page.waitForTimeout(3000);

    await detailReportPage.selectProjects('Other - PK BI Tool');

    //await page.pause();

    await detailReportPage.selectBillingFilter('Hourly');

    await detailReportPage.selectCSMFilter('Danyelle Ellett');

     // Download CSV
        const hoursFilePath = await detailReportPage.downloaddetailReport();
    
        const hoursRows = await readCSV(hoursFilePath);
    
        // Basic Validation
        validateRowExists(hoursRows);
    
        validateCSVNotEmpty(hoursRows);
    
        // Header Validation
        validateHeaders(hoursRows, [
            "QB Project Name",
            "Client Name",
            "Project Name",
            "Billing Type",
            "CSM",
            "Service Line",
            "Tech Stack",
            "Project Type",
            "Industry Type",
            "Actual Working Hrs",
            "Total Allocated Hrs",
            "Monthly Allocated Hrs",
            "Adjusted FTE Hours",
            "% Paid"
        ]);
    
        // Data Validation
        validateColumnValue(
            hoursRows,
            "Project Name",
            "Other - PK BI Tool"
        );
    
        console.log(Object.keys(hoursRows[0]));
    
        // Screenshot
        await captureScreenshot(
            page,
            "detailReport"
        );

    console.log("====================================");
    console.log("DETAIL REPORT TEST COMPLETED");
    console.log("====================================");


});
