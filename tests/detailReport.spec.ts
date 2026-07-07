import { test, expect } from '@playwright/test';
import { LoginPage } from "../pages/LoginPage";
import { detailReport } from "../pages/detailReport";



test('Detail Report', async ({ page }) => {

    console.log("====================================");
    console.log("DETAIL REPORT TEST STARTED");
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

    // Open FTE Report
    const detailReportPage = new detailReport(page);

    await detailReportPage.openReport();

    //await page.pause();

    await page.waitForTimeout(6000);

    await detailReportPage.selectDateFilter();

    await page.waitForTimeout(3000);

    await detailReportPage.selectClientFilter('BI Tool');

    console.log('Selecting Client Filter');

    //await page.pause();

    await page.waitForTimeout(4000);

    await detailReportPage.selectProjectFilter('Other - PK BI Tool');

    await page.pause();



















    // Screenshot
    await page.screenshot({
        path: "screenshots/detailReport.png",
        fullPage: true
    });



    console.log("====================================");
    console.log("DETAIL REPORT TEST COMPLETED");
    console.log("====================================");


});
