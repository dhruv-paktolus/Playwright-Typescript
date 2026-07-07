import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { dashboardFilters } from '../pages/dashboardFilters';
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



test('Username Filter', async ({ page }) => {

    console.log('====================================');
    console.log('TEST STARTED');
    console.log('====================================');

    // Login
    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
        process.env.EMAIL!,
        process.env.PASSWORD!
    );

    await expect(page).toHaveURL(/dashboard/);

    // Wait for dashboard to load
    await page.waitForLoadState('networkidle');

    console.log('Login Successful');
    console.log('Current URL :', page.url());

    // Dashboard actions
    const dashboardPage = new dashboardFilters(page);

    // Date Filter
    await dashboardPage.selectDateFilter();

    await dashboardPage.clearUserFilter();

    console.log('User Filter Cleared');

    await page.waitForTimeout(2000);

    await dashboardPage.selectUser('Dhruv Jawkhedkar');

    console.log('Selected User : Dhruv Jawkhedkar');

    await page.waitForTimeout(3000);

    await dashboardPage.selectclient('BI Tool');

    console.log('Selecting Client Filter');

    await page.waitForTimeout(4000);

    await dashboardPage.selectProjects('Other - PK BI Tool');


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
    );

    validateColumnValue(
        timeEntriesRows,
        "Project",
        "Other - PK BI Tool"
    );

    validateColumnValue(
        timeEntriesRows,
        "Billable",
        "TRUE"
    );


    // Screenshot
    await captureScreenshot(
        page,
        "dashboardFilter"
    );


    console.log('Screenshot Captured');
    console.log('====================================');
    console.log('TEST COMPLETED');
    console.log('====================================');

});


