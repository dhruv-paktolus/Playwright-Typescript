import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { reportStep } from '../utils/allureUtils';


test('Valid Login', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await reportStep("Login", async () => {

        await loginPage.navigate();

        await loginPage.login(
            process.env.EMAIL!,
            process.env.PASSWORD!
        );

    });

    await expect(page).toHaveURL(/dashboard/);

    console.log("Login Successful");

    await page.screenshot({
        path: 'screenshots/login-success.png',
        fullPage: true
    });

    await loginPage.logout()

});

test('Invaild Email + Invalid Password', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
        process.env.INVALID_EMAIL!,
        process.env.INVALID_PASSWORD!
    );

    await page.screenshot({
        path: 'screenshots/login-fail.png',
        fullPage: true
    });

    await expect(
        page.getByText('Invalid credentials')
    ).toBeVisible();

    console.log("Invalid Login Validation Passed");

});