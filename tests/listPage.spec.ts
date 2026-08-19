import { test, expect } from '@playwright/test';
test.setTimeout(210000);
import { LoginPage } from "../pages/LoginPage";
import { listPage } from "../pages/listPage";
import { downloadAndValidateCSV } from '../utils/reportUtils';
import {
    PROJECT_LIST_HEADERS,
    PROJECT_STATUS
} from "../utils/constants";
import { validateColumnValue } from '../utils/csvValidation';
import { captureScreenshot } from '../utils/screenshotUtils';
import {
    reportStep,
    setReport
} from '../utils/allureUtils';


test('List Page', async ({ page }) => {

    await setReport(
        "BI Tool",
        "Reports",
        "List Page"
    );

    console.log("====================================");
    console.log("LIST PAGE TEST STARTED");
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

    // Open List Page
    const projectList = new listPage(page);

    await reportStep("Open List Page", async () => {

        await projectList.openProject();

    });

    await page.waitForTimeout(6000);

    // Clear Status if already selected

    await projectList.clearAllFilters();

    await page.waitForTimeout(1000);

    await reportStep("Select Client", async () => {

        await projectList.selectClientFilter("BI Tool");

    });

    console.log('Selecting Client Filter');

    await page.waitForTimeout(3000);

    //========================== Billing Type Hourly Project ==========================


    await reportStep("Select Project", async () => {

        await projectList.selectProjects('Other - PK BI Tool');

    });

    await reportStep("Select Billing Type", async () => {

        await projectList.selectBillingFilter('Hourly');

    });

    await reportStep("Select CSM", async () => {

        await projectList.selectCSMFilter('Danyelle Ellett');

    });

    await page.waitForTimeout(3000);

    //await page.pause();

    await reportStep("Open Edit", async () => {

        await projectList.openEdit();

    });

    //await page.pause();

    await page.waitForTimeout(3000);

    await projectList.selectProjectType('Consulting');
    console.log("Project Type Done");

    await projectList.selectIndustryType('Insurance');
    console.log("Industry Done");

    await projectList.selectServiceLine('GEO');
    console.log("Service Line Done");

    //await projectList.selectCSMFilter('Danyelle Ellett');

    await page.waitForTimeout(1000);

    //await page.pause();

    await reportStep("Select Tech Stack", async () => {

        await projectList.selectTechStack("Android");

        await page.waitForTimeout(2000);

        // await projectList.clickSave();

    });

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

    await page.waitForTimeout(3000);

    // Screenshot
    await captureScreenshot(
        page,
        "listPage"
    );

    //====================== Billing Type Project ================================


    await projectList.selectProjects('Creatio Sales Module');

    await projectList.selectBillingFilter('Project');

    //await page.pause();

    await page.waitForTimeout(3000);

    await projectList.openEdit();

    // await page.waitForTimeout(3000);

    //await projectList.selectCSMFilter('Ankit Narwade');

    await page.waitForTimeout(3000);

    await projectList.selectTechStack('Creatio');

    await projectList.clickSave();

    await page.waitForTimeout(3000);

    // Screenshot
    await captureScreenshot(
        page,
        "listPage(Project Billing)"
    );

    //====================== Billing Type Retainer Project ================================  

    // Clear Status if already selected


    await projectList.clearAllFilters();

    await page.waitForTimeout(2000);

    await projectList.selectProjects('Other - PK Sales');

    await projectList.selectBillingFilter('Retainer');

    //await page.pause();

    await page.waitForTimeout(3000);

    await projectList.openEdit();

    // await page.waitForTimeout(3000);

    //await projectList.selectCSMFilter('Tabish Khan, Beau Richmond');

    await page.waitForTimeout(3000);

    await projectList.selectTechStack("MySQL");

    await page.waitForTimeout(2000);

    await projectList.clickSave();

    await page.waitForTimeout(3000);

    // Screenshot
    await reportStep("Capture Screenshot", async () => {

        await captureScreenshot(
            page,
            "listPage"
        );

    });


    console.log("====================================");
    console.log("LIST PAGE TEST COMPLETED");
    console.log("====================================");

    await page.close();

    console.log("PAGE CLOSED");
    
});