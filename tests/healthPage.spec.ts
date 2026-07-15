import { test, expect } from '@playwright/test';
test.setTimeout(180000);
import { LoginPage } from "../pages/LoginPage";
import { healthPage } from "../pages/healthPage";
import { downloadAndValidateCSV } from '../utils/reportUtils';
import {
    HEALTH_REPORT_HEADERS,
    PROJECT_STATUS
} from "../utils/constants";
import { validateColumnValue } from '../utils/csvValidation';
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

    // Open Health Page
    const projectHealth = new healthPage(page);

    await projectHealth.openProject();

    await page.waitForTimeout(6000);

    // Clear Status if already selected
    await projectHealth.clearStatusFilter();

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

    // Default Report Download
    const defaultRows = await downloadAndValidateCSV(
        () => projectHealth.downloadhealthReport(),
        HEALTH_REPORT_HEADERS
    );

    validateColumnValue(
        defaultRows,
        "Project Name",
        "Other - PK BI Tool"
    );

    await projectHealth.clearAllFilters();

    await page.waitForLoadState('networkidle');

    await page.waitForTimeout(3000);

    for (const status of PROJECT_STATUS) {

        console.log(`========== ${status} START ==========`);

        await projectHealth.selectStatus(status);
        console.log(`${status} selected`);

        await page.waitForTimeout(2000);

        console.log(`${status} downloading`);

        const rows = await downloadAndValidateCSV(
            () => projectHealth.downloadhealthReport(),
            HEALTH_REPORT_HEADERS
        );

        console.log(`${status} download completed`);

        validateColumnValue(rows, "Status", status);

        console.log(`${status} validation passed`);

        await projectHealth.clearStatusFilter();

        console.log(`${status} filter cleared`);

        await page.pause();

        // Overage
        await projectHealth.openOverage();
        console.log("Overage Opened");

        await page.waitForTimeout(2000);

        const overageRows = await downloadAndValidateCSV(
            () => projectHealth.downloadOverageReport(),
            HEALTH_REPORT_HEADERS
        );

        validateColumnValue(
            overageRows,
            "Status",
            status
        );

        // No Allocation
        await projectHealth.openNoAllocation();
        console.log("No Allocation Opened");

        await page.waitForTimeout(2000);

        const noAllocationRows = await downloadAndValidateCSV(
            () => projectHealth.downloadNoAllocationReport(),
            HEALTH_REPORT_HEADERS
        );

        validateColumnValue(
            noAllocationRows,
            "Status",
            status
        );



        console.log(`========== ${status} END ==========\n`);

    }

    // await page.pause();

    //await projectHealth.openAddButton();

    // await page.waitForTimeout(2000);

    await captureScreenshot(
        page,
        "healthPage"
    );


    console.log("====================================");
    console.log("HEALTH PAGE TEST COMPLETED");
    console.log("====================================");
});
