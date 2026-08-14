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
import {
    reportStep,
    setReport
} from '../utils/allureUtils';
import { captureScreenshot } from '../utils/screenshotUtils';



test('Detail Report', async ({ page }) => {

    await setReport(
        "BI Tool",
        "Reports",
        "Detail Report"
    );

    console.log("====================================");
    console.log("DETAIL REPORT TEST STARTED");
    console.log("====================================");

    // Login
    const loginPage = new LoginPage(page);

    await reportStep("Login", async () => {

        await loginPage.navigate();

        await loginPage.login(
            process.env.EMAIL!,
            process.env.PASSWORD!
        );

    });

    await page.waitForLoadState('networkidle');

    console.log("Login Successful");
    console.log("Current URL:", page.url());

    // Open Detail Report
    const detailReportPage = new detailReport(page);

    await reportStep("Open Detail Report", async () => {

        await detailReportPage.openReport();

    });

    await page.waitForTimeout(8000);

    await reportStep("Select Date Filter", async () => {

        await detailReportPage.selectDateFilter();

    });

    await page.waitForTimeout(2000);

    await reportStep("Select Client", async () => {

        await detailReportPage.selectClientFilter(
            "BI Tool"
            //"BLCK Ops"
        );

    });

    console.log('Selecting Client Filter');

    await page.waitForTimeout(3000);

    await reportStep("Select Project", async () => {

        await detailReportPage.selectProjects(
            "Other - PK BI Tool"
            //"Project- Chemometric Algorithm"
        );

    });
    console.log('Selecting Project Filter');

    //await page.pause();

     await reportStep("Select Billing Type", async () => {

        await detailReportPage.selectBillingFilter(
            "Hourly"
        );
         //await detailReportPage.selectBillingFilter("Project");
    });

    await reportStep("Select CSM", async () => {

        await detailReportPage.selectCSMFilter(
            "Danyelle Ellett"
        );

    });

    // Download CSV
    let hoursFilePath = "";

    await reportStep("Download Detail Report CSV", async () => {

        hoursFilePath =
            await detailReportPage.downloaddetailReport();

    });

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
        //"Project- Chemometric Algorithm"
    );

    console.log(Object.keys(hoursRows[0]));

    // Screenshot
    await reportStep("Capture Screenshot", async () => {

        await captureScreenshot(
            page,
            "detailReport"
        );

    });

    console.log("====================================");
    console.log("DETAIL REPORT TEST COMPLETED");
    console.log("====================================");

    // detailReportPage.browserclose();

});
