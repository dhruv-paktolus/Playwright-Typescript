import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { clientPage } from '../pages/clientPage';
import { captureScreenshot } from '../utils/screenshotUtils';



test('Client Page Test', async ({ page }) => {

    console.log("====================================");
    console.log("CLIENT PAGE TEST STARTED");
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

    // Open Client Page
        const projectClient = new clientPage(page);
    
        await projectClient.openProject();

    await projectClient.selectClientFilter('BI Tool');

    console.log('Selecting Client Filter');

    await page.waitForTimeout(3000);

    await projectClient.addClient();

    await page.waitForTimeout(1000);

 // Screenshot
        await captureScreenshot(
            page,
            "clientPage"
        );

    console.log("====================================");
    console.log("CLIENT PAGE TEST COMPLETED");
    console.log("====================================");

    //await page.pause();


});