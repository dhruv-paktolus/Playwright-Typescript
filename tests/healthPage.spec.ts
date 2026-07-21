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

    await projectHealth.clearOverageFilter();

    await projectHealth.clearNoAllocationFilter();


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
    const headerRows = await downloadAndValidateCSV(
        () => projectHealth.downloadhealthReport(),
        HEALTH_REPORT_HEADERS
    );

    validateColumnValue(
        headerRows,
        "Project Name",
        "Other - PK BI Tool"
    );

    console.log("Header Filter Report Downloaded");

    await projectHealth.clearAllFilters();

    await page.waitForLoadState('networkidle');

    await page.waitForTimeout(3000);

    await projectHealth.clearOverageFilter();

    await projectHealth.clearNoAllocationFilter();


    // =======================================
    // Status Filter Validation
    // =======================================

    for (const status of PROJECT_STATUS) {

        console.log(`========== ${status} START ==========`);

        await projectHealth.selectStatus(status);

        await page.waitForTimeout(2000);

        const rows = await downloadAndValidateCSV(
            () => projectHealth.downloadhealthReport(),
            HEALTH_REPORT_HEADERS
        );

        validateColumnValue(
            rows,
            "Status",
            status
        );

        console.log(`${status} validation passed`);

        await projectHealth.clearStatusFilter();

        await page.waitForTimeout(2000);

        console.log(`========== ${status} END ==========\n`);
    }


    // =======================================
    // Remove Overage / No Allocation if already selected
    // =======================================

    await projectHealth.clearOverageFilter();

    await projectHealth.clearNoAllocationFilter();

    await page.waitForTimeout(2000);


    // =======================================
    // Overage Report Download
    // =======================================

    await projectHealth.openOverage();

    await page.waitForTimeout(3000);

    const overageRows = await downloadAndValidateCSV(
        () => projectHealth.downloadOverageReport(),
        HEALTH_REPORT_HEADERS
    );

    console.log("Overage Report Downloaded");


    // =======================================
    // No Allocation Report Download
    // =======================================

    await projectHealth.openNoAllocation();

    await page.waitForTimeout(3000);

    const noAllocationRows = await downloadAndValidateCSV(
        () => projectHealth.downloadNoAllocationReport(),
        HEALTH_REPORT_HEADERS
    );

    console.log("No Allocation Report Downloaded");

    await projectHealth.clearNoAllocationFilter();

    await page.waitForTimeout(2000);

    // =======================
    // Back to Project
    // =======================

    await projectHealth.applyProjectFilter();

    await page.waitForTimeout(3000);
    
    //await page.pause();

    await projectHealth.openAddButton();

    await page.waitForTimeout(3000);

    await projectHealth.clickNotes();

    await page.waitForTimeout(3000);

    await projectHealth.clickDetails();

    await page.waitForTimeout(3000);

    await projectHealth.clickTotalTimeExpended();

    await page.waitForTimeout(3000);

    await projectHealth.clickAuditLog();

    await page.waitForTimeout(3000);

    await projectHealth.clickCloseButton();


    await captureScreenshot(
        page,
        "healthPage"
    );


    console.log("====================================");
    console.log("HEALTH PAGE TEST COMPLETED");
    console.log("====================================");
});
