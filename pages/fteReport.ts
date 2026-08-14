    import { Page } from '@playwright/test';
    import { BasePage } from './basePage';


    export class fteReport extends BasePage {

        constructor(page: Page) {
            super(page);
        }

        async openReport() {

            // Sidebar toggle
            await this.page.getByRole('button').nth(4).click();

            await this.page.getByRole('button', { name: 'Report' }).click();

            await this.page.getByRole('link', { name: 'FTE Report' }).click();

            await this.page.getByRole('complementary').getByRole('button').filter({ hasText: /^$/ }).click();

            await this.page.waitForTimeout(6000);

        }

        async downloadFTEReport(): Promise<string> {
            return await this.downloadCSV();
        }


    }
