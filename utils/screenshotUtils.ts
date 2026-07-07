import { Page } from '@playwright/test';
import path from 'path';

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

    console.log(`Screenshot Saved : ${screenshotPath}`);
}