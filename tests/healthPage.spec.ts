import { test, expect } from '@playwright/test';
test.setTimeout(210000);
import { LoginPage } from "../pages/LoginPage";
import { healthPage } from "../pages/healthPage";
import { downloadAndValidateCSV } from '../utils/reportUtils';
import {
    HEALTH_REPORT_HEADERS,
    PROJECT_STATUS
} from "../utils/constants";
import { validateColumnValue } from '../utils/csvValidation';
import { captureScreenshot } from '../utils/screenshotUtils';
import {
    reportStep,
    setReport
} from "../utils/allureUtils";




test("Health Page", async ({ page }) => {

    await setReport(
        "BI Tool",
        "Reports",
        "Health Report"
    );

    console.log("====================================");
    console.log("HEALTH PAGE TEST STARTED");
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

    // Open Health Page
    const projectHealth = new healthPage(page);

    await reportStep(
        "Open Health Page",
        async () => {

            await projectHealth.openProject();

        }
    );

    await page.waitForTimeout(6000);

    // Clear Status if already selected
    await projectHealth.clearStatusFilter();

    await projectHealth.clearOverageFilter();

    await projectHealth.clearNoAllocationFilter();

    await reportStep("Select Date Filter", async () => {

        await projectHealth.selectDateFilter();

    });

    await reportStep("Select Client", async () => {

        await projectHealth.selectClientFilter("BI Tool");
        //await projectHealth.selectClientFilter("BLCK Ops");

    });

    console.log('Selecting Client Filter');

    await page.waitForTimeout(3000);

    await reportStep("Select Project", async () => {

        await projectHealth.selectProjects("Other - PK BI Tool");
        //await projectHealth.selectProjects("Project- Chemometric Algorithm");

    });

    await reportStep("Select Billing Type", async () => {

        await projectHealth.selectBillingFilter('Hourly');
        //await projectHealth.selectBillingFilter('Project');

    });

    await reportStep("Select CSM", async () => {

        await projectHealth.selectCSMFilter('Danyelle Ellett');

    });

    await page.waitForTimeout(3000);

    await reportStep("Select Industry", async () => {

        await projectHealth.selectIndustry('Insurance');
        //await projectHealth.selectIndustry('High Tech');

    });

    await page.waitForTimeout(1000);

    await reportStep("Select Project Type", async () => {

        await projectHealth.selectProjectType('Consulting');
        //await projectHealth.selectProjectType('Development Project');

    });

    await page.waitForTimeout(1000);

    await reportStep("Select Service Line", async () => {

        await projectHealth.selectServiceLine('GEO');
        //await projectHealth.selectServiceLine('Platform Engineering');

    });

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
        //"Project- Chemometric Algorithm"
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


    // ============================================
    // Overage Report Download
    // ============================================

    await projectHealth.openOverage();

    await page.waitForTimeout(3000);

    await reportStep("Download Overage Report", async () => {

        await downloadAndValidateCSV(
            () => projectHealth.downloadOverageReport(),
            HEALTH_REPORT_HEADERS
        );

    });

    console.log("Overage Report Downloaded");


    // ============================================
    // No Allocation Report Download
    // ============================================

    // Select No Allocation filter
    await projectHealth.openNoAllocation();

    await page.waitForTimeout(3000);

    // Download No Allocation Report
    await reportStep("Download No Allocation Report", async () => {

        await downloadAndValidateCSV(
            () => projectHealth.downloadNoAllocationReport(),
            HEALTH_REPORT_HEADERS
        );

    });

    console.log("No Allocation Report Downloaded");


    // ============================================
    // Deselect No Allocation Filter
    // ============================================

    await projectHealth.clearNoAllocationFilter();

    await page.waitForTimeout(2000);

    console.log("No Allocation Filter Removed");
    await projectHealth.clearNoAllocationFilter();

    await page.waitForTimeout(2000);

    console.log("No Allocation Filter Removed");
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

    await page.close();

    console.log("PAGE CLOSED");
});
