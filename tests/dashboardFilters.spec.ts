import { test, expect } from '@playwright/test';
test.setTimeout(220000);
import { LoginPage } from '../pages/LoginPage';
import { dashboardFilters } from '../pages/dashboardFilters';
import { readCSV } from '../utils/csvUtils';
import {
    validateCSVNotEmpty,
    validateRowExists,
    validateHeaders,
    validateColumnValue
} from '../utils/csvValidation';
import { captureScreenshot } from '../utils/screenshotUtils';
import {
    reportStep,
    setReport
} from "../utils/allureUtils";



test('Username Filter', async ({ page }) => {

    await setReport(
        "BI Tool Automation",
        "Dashboard Module",
        "Dashboard Filters Validation"
    );

    console.log('====================================');
    console.log('DASHBOARD TEST STARTED');
    console.log('====================================');

    const loginPage = new LoginPage(page);

    await reportStep("Login", async () => {

        await loginPage.navigate();

        await loginPage.login(
            process.env.EMAIL!,
            process.env.PASSWORD!
        );

    });


    await expect(page).toHaveURL(/dashboard/);

    // Wait for dashboard to load
    await page.waitForLoadState('networkidle');

    console.log('Login Successful');
    console.log('Current URL :', page.url());

    // Dashboard actions
    const dashboardPage = new dashboardFilters(page);

    // Date Filter
    await reportStep("Select Date Filter", async () => {

        await dashboardPage.selectDateFilter();

    });

    await dashboardPage.clearUserFilter();

    console.log('User Filter Cleared');

    await page.waitForTimeout(2000);

    await reportStep("Select User", async () => {

        await dashboardPage.clearUserFilter();

        await page.waitForTimeout(4000);

        await dashboardPage.selectUser("Dhruv Jawkhedkar");
        //await dashboardPage.selectUser("Shreekanth Chintamalla");

    });

    //console.log('Selected User : Shreekanth Chintamalla');
    console.log('Selected User : Dhruv Jawkhedkar');

    await page.waitForTimeout(3000);

    await reportStep("Select Client", async () => {

        await dashboardPage.selectclient("BI Tool");
        //await dashboardPage.selectclient("BLCK Ops");

    });

    console.log('Selecting Client Filter');

    await page.waitForTimeout(4000);

    await reportStep("Select Project", async () => {

        await dashboardPage.selectProjects("Other - PK BI Tool");
        //await dashboardPage.selectProjects("Project- Chemometric Algorithm");

    });

    console.log('Selecting Project Filter');

    await page.waitForTimeout(4000);

    console.log('Current URL :', page.url());

    const hoursFilePath = await dashboardPage.downloadHoursLoggedCSV();

    const hoursRows = await readCSV(hoursFilePath);

    // Basic Validation
    validateRowExists(hoursRows);

    validateCSVNotEmpty(hoursRows);

    // Header Validation
    validateHeaders(hoursRows, [
        "S#",
        "Date",
        "Email",
        "Name",
        "Total Hours Logged",
        "Expected Working Hours",
        "Working Hours Logged",
        "% Total Hours Logged",
        "% Working Hours Logged",
        "Billable Hours",
        "% Billable",
        "Non-Billable Hours",
        "% Non-Billable",
        "OOO",
        "Unutilized Hours",
        "% Unutilized"
    ]);

    // Data Validation
    validateColumnValue(hoursRows, "Name", "Dhruv Jawkhedkar");
    //validateColumnValue(hoursRows, "Name", "Shreekanth Chintamalla");

    console.log(Object.keys(hoursRows[0]));

    const timeFilePath = await dashboardPage.downloadTimeEntriesCSV();

    const timeEntriesRows = await readCSV(timeFilePath);

    // Basic Validation
    validateRowExists(timeEntriesRows);

    validateCSVNotEmpty(timeEntriesRows);

    // Header Validation
    validateHeaders(timeEntriesRows, [
        "Main Date",
        "Username",
        "Project",
        "Task Name",
        "Task Status",
        "Time Label",
        "Billable",
        "Description",
        "Hours"
    ]);

    // Data Validation
    validateColumnValue(
        timeEntriesRows,
        "Username",
        "Dhruv Jawkhedkar"
        //"Shreekanth Chintamalla"
    );

    validateColumnValue(
        timeEntriesRows,
        "Project",
        "Other - PK BI Tool"
        //"Project- Chemometric Algorithm"
    );

    validateColumnValue(
        timeEntriesRows,
        "Billable",
        "TRUE"
    );


    // Screenshot
    await reportStep("Capture Screenshot", async () => {

        await captureScreenshot(
            page,
            "dashboardFilter"
        );

    });


    console.log('Screenshot Captured');
    console.log('====================================');
    console.log('DASHBOARD TEST COMPLETED');
    console.log('====================================');

    // dashboardPage.browserclose();
});


