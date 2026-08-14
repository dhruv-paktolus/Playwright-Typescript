import { Page } from '@playwright/test';
import path from 'path';
import { allure } from 'allure-playwright';
import { ContentType } from 'allure-js-commons';

export async function captureScreenshot(
    page: Page,
    fileName: string
): Promise<void> {

    const screenshotPath = path.join(
        process.cwd(),
        'screenshots',
        `${fileName}.png`
    );

    await page.screenshot({
        path: screenshotPath,
        fullPage: true
    });

    // Attach screenshot to Allure
    await allure.attachment(
        fileName,
        await page.screenshot(),
        ContentType.PNG
    );

    console.log(`Screenshot Saved : ${screenshotPath}`);
}