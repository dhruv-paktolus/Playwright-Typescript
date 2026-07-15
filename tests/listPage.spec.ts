import { test, expect } from '@playwright/test';
test.setTimeout(180000);
import { LoginPage } from "../pages/LoginPage";
import { listPage } from "../pages/listPage";
import { downloadAndValidateCSV } from '../utils/reportUtils';
import {
    PROJECT_LIST_HEADERS,
    PROJECT_STATUS
} from "../utils/constants";
import { validateColumnValue } from '../utils/csvValidation';
import { captureScreenshot } from '../utils/screenshotUtils';


test('List Page', async ({ page }) => {

    console.log("====================================");
    console.log("LIST PAGE TEST STARTED");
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

    // Open List Page
    const projectList = new listPage(page);

    await projectList.openProject();

    await page.waitForTimeout(6000);

    // Clear Status if already selected
    await projectList.clearStatusFilter();

    await page.waitForTimeout(1000);

    await projectList.selectClientFilter('BI Tool');

    console.log('Selecting Client Filter');

    await page.waitForTimeout(3000);

    await projectList.selectProjects('Other - PK BI Tool');

    await projectList.selectBillingFilter('Hourly');

    await projectList.selectCSMFilter('Danyelle Ellett');

    await page.waitForTimeout(3000);

    //await page.pause();

    await projectList.openEdit();

    await page.waitForTimeout(3000);

    await projectList.selectProjectType('Consulting');

    await page.waitForTimeout(1000);

    await projectList.selectIndustryType('Insurance');

    await page.waitForTimeout(1000);

    await projectList.selectServiceLine('GEO');

    await page.waitForTimeout(1000);

    await projectList.selectTechStack('Android');

    await page.waitForTimeout(2000);

    await projectList.addNotes("Automation testing by Playwright");

    await page.waitForTimeout(2000);

    await projectList.clickSave();

    // Default Report Download
    const defaultRows = await downloadAndValidateCSV(
        () => projectList.downloadlistReport(),
        PROJECT_LIST_HEADERS
    );

    validateColumnValue(
        defaultRows,
        "Project Name",
        "Other - PK BI Tool"
    );

    await projectList.clearAllFilters();

    await page.waitForLoadState('networkidle');

    await page.waitForTimeout(3000);


    // Status Loop
    for (const status of PROJECT_STATUS) {

        console.log(`========== ${status} START ==========`);

        await projectList.selectStatus(status);
        console.log(`${status} selected`);

        await page.waitForTimeout(2000);

        console.log(`${status} downloading`);

        const rows = await downloadAndValidateCSV(
            () => projectList.downloadlistReport(),
            PROJECT_LIST_HEADERS
        );

        console.log(`${status} download completed`);

        validateColumnValue(rows, "Status", status);

        console.log(`${status} validation passed`);

        await projectList.clearStatusFilter();

        console.log(`${status} filter cleared`);
    }
    // Screenshot
    await captureScreenshot(
        page,
        "listPage"
    );


    console.log("====================================");
    console.log("LIST PAGE TEST COMPLETED");
    console.log("====================================");

});