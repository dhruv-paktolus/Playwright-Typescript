import { test, expect } from '@playwright/test';
import { UserProductionReport } from '../pages/UserProductionReport';
import { LoginPage } from "../pages/LoginPage";
import { readCSV } from '../utils/csvUtils';
import {
    validateCSVNotEmpty,
    validateRowExists,
    validateHeaders,
    validateColumnValue
} from '../utils/csvValidation';
import { captureScreenshot } from '../utils/screenshotUtils';


test('User Production Report', async ({ page }) => {

    console.log("====================================");
    console.log("USER PRODUCTION REPORT TEST STARTED");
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

    // Open User Production Report
    const ReportPage = new UserProductionReport(page);

    await ReportPage.openReport();

    //await page.pause();

    await page.waitForTimeout(6000);

    await ReportPage.selectDateFilter();

    //await page.pause();

    await page.waitForTimeout(3000);

    await ReportPage.selectClientFilter('BI Tool');

    console.log('Selecting Client Filter');

    await page.waitForTimeout(4000);

    await ReportPage.selectProjects('Other - PK BI Tool');

    console.log('Selecting Project Filter');

    await page.waitForTimeout(3000);

    // Assertion
    await expect(page).toHaveURL(/report/);

    console.log('Current URL :', page.url());

    // Username Filter
    await ReportPage.clearUserFilter();

    console.log('User Filter Cleared');

    await page.waitForTimeout(3000);

    await page.pause();

    await ReportPage.selectUser("Dhruv Jawkhedkar");

    console.log('Selected User : Dhruv Jawkhedkar');

    await page.waitForTimeout(3000);
    

    // const users = ["Dhruv Jawkhedkar","Sandip Chavda","Harshad Hakeem, Mohd Abuzer"];

    // for (const user of users) {

    //     await ReportPage.clearUserFilter();

    //     await ReportPage.selectUser(user);

    //     console.log(`Selected User : ${user}`);

    // }
    // Download CSV
        const hoursFilePath = await ReportPage.downloadUserProductionReport();
    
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
    );

    console.log(Object.keys(hoursRows[0]));

    await page.waitForTimeout(3000);

    // Screenshot
    await captureScreenshot(
        page,
        "UserProductionReport"
    );

    console.log("====================================");
    console.log("User Production REPORT TEST COMPLETED");
    console.log("====================================");

});