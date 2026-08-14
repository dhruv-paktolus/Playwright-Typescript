import { test, expect } from '@playwright/test';
test.setTimeout(180000);
import { UserProductionReport } from '../pages/UserProductionReport';
import { LoginPage } from "../pages/LoginPage";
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


test('User Production Report', async ({ page }) => {

    await setReport(
        "BI Tool",
        "Reports",
        "User Production Report"
    );

    console.log("====================================");
    console.log("USER PRODUCTION REPORT TEST STARTED");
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

    // Open User Production Report
    const ReportPage = new UserProductionReport(page);

    await reportStep("Open User Production Report", async () => {

        await ReportPage.openReport();

    });

    //await page.pause();

    await page.waitForTimeout(8000);

    await reportStep("Select Date Filter", async () => {

        await ReportPage.selectDateFilter();

    });

    //await page.pause();

    await page.waitForTimeout(3000);

    await reportStep("Select Client", async () => {

        await ReportPage.selectClientFilter("BI Tool");
        //await ReportPage.selectClientFilter("BLCK Ops");

    });

    console.log('Selecting Client Filter');

    await page.waitForTimeout(4000);

    await reportStep("Select Project", async () => {

        await ReportPage.selectProjects("Other - PK BI Tool");
        //await ReportPage.selectProjects("Project- Chemometric Algorithm");

    });

    console.log('Selecting Project Filter');

    await page.waitForTimeout(3000);

    // Assertion
    await expect(page).toHaveURL(/report/);

    console.log('Current URL :', page.url());

    // // Username Filter
    // await ReportPage.clearUserFilter();

    // console.log('User Filter Cleared');

    // await page.waitForTimeout(3000);

    //await page.pause();

    await reportStep("Select User", async () => {

        await ReportPage.clearUserFilter();

        await page.waitForTimeout(3000);

        await ReportPage.selectUser("Dhruv Jawkhedkar");
        //await ReportPage.selectUser("Danyelle Ellett");

    });

    console.log('Selected User : Dhruv Jawkhedkar');
    //console.log('Selected User : Danyelle Ellett');

    await page.waitForTimeout(5000);

    // Download CSV
    let hoursFilePath = "";

    await reportStep("Download User Production CSV", async () => {

        hoursFilePath = await ReportPage.downloadUserProductionReport();

    });

    const hoursRows = await readCSV(hoursFilePath);

    // Basic Validation
    validateRowExists(hoursRows);

    validateCSVNotEmpty(hoursRows);

    // Header Validation
    validateHeaders(hoursRows, [
        "QB Project Name",
        "Email",
        "Name",
        "Client Name",
        "Project",
        "Billing Type",
        "Actual Working Hours"
    ]);

    // Data Validation
    validateColumnValue(
        hoursRows,
        "Project",
        "Other - PK BI Tool"
        //"Project- Chemometric Algorithm"
    );

    console.log(Object.keys(hoursRows[0]));

    await page.waitForTimeout(3000);

    // Screenshot
    await reportStep("Capture Screenshot", async () => {

        await captureScreenshot(
            page,
            "UserProductionReport"
        );

    });

    console.log("====================================");
    console.log("User Production REPORT TEST COMPLETED");
    console.log("====================================");

    //ReportPage.browserclose();
});