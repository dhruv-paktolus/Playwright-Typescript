import { test, expect } from '@playwright/test';
import { LoginPage } from "../pages/LoginPage";
import { projectOverage } from '../pages/projectOverage';
import { readCSV } from '../utils/csvUtils';
import {
    validateColumnValue,
    validateCSVNotEmpty,
    validateHeaders,
    validateRowExists
} from '../utils/csvValidation';
import {
    reportStep,
    setReport
} from '../utils/allureUtils';
import { captureScreenshot } from '../utils/screenshotUtils';


test('Overage Report', async ({ page }) => {
    await setReport(
        "BI Tool",
        "Reports",
        "Overage Report"
    );

    console.log("====================================");
    console.log("OVERAGE REPORT TEST STARTED");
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

    // Open Overage Report
    const projectOveragePage = new projectOverage(page);

    await reportStep("Open Overage Report", async () => {

        await projectOveragePage.openReport();

    });

    await page.waitForTimeout(6000);

    await reportStep("Select Date Filter", async () => {

        await projectOveragePage.selectDateFilter();

    });

    await page.waitForTimeout(2000);

    await reportStep("Select Client", async () => {

        await projectOveragePage.selectClientFilter(
            "Dealer Alchemist"
        );

    });

    console.log('Selecting Client Filter');

    await page.waitForTimeout(3000);

    await reportStep("Select Project", async () => {

        await projectOveragePage.selectProjects(
            "Retainer - Dedicated Resources"
        );

    });

    //await page.pause();

    await reportStep("Select Billing Type", async () => {

        await projectOveragePage.selectBillingFilter('Retainer');

    });

    await reportStep("Select CSM", async () => {

        await projectOveragePage.selectCSMFilter('Kyle Olson');

    });

    // Download CSV
    let hoursFilePath = "";

    await reportStep("Download Overage Report CSV", async () => {

        hoursFilePath =
            await projectOveragePage.downloadOverageReport();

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
        "Overage Hrs",
    ]);

    // Data Validation
    validateColumnValue(
        hoursRows,
        "Project Name",
        "Retainer - Dedicated Resources"
    );

    console.log(Object.keys(hoursRows[0]));

    // Screenshot
    await reportStep("Capture Screenshot", async () => {

        await captureScreenshot(
            page,
            "OverageReport"
        );

    });

    console.log("====================================");
    console.log("OVERAGE REPORT TEST COMPLETED");
    console.log("====================================");


});
