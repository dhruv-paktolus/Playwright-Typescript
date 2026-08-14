import { Page } from '@playwright/test'
import { BasePage } from './basePage';


export class UserProductionReport extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    async openReport() {

        // Sidebar toggle
        await this.page.getByRole('button').nth(4).click();

        await this.page.getByRole('button', { name: 'Report' }).click();

        await this.page.getByRole('link', { name: 'User Production Report' }).click();

        await this.page.waitForTimeout(4000);

        await this.page.getByRole('complementary').getByRole('button').filter({ hasText: /^$/ }).click();

        await this.page.waitForTimeout(6000);

    }


    async selectDateFilter() {

        await this.page.locator('#date').click();

        // await this.page.getByRole('button',{
        //     name: 'February',
        //     exact: true
        // }).click();

        await this.page.waitForTimeout(3000);

        await this.page.getByRole('button', {
            name: 'June',
            exact: true
        }).click();


    }


    async clearUserFilter() {

        const userFilter = this.page
            .getByRole('combobox')
            .filter({ hasText: 'Username' });

        const clearIcon = userFilter.locator('[data-testid="clear-icon"]');

        if (await clearIcon.count() > 0) {

            await clearIcon.click();

            console.log("User Filter Cleared");

            await this.page.waitForTimeout(1000);

        } else {

            console.log("User Filter Already Empty");
        }
    }


    async selectClientFilter(client: string) {
        const chipButton = this.page.locator(`div[title="${client}"] button`);

        if (await chipButton.isVisible()) {
            await chipButton.click();
            console.log(`${client} Removed`);
            await this.page.waitForTimeout(1000);
        }

        await this.page.getByRole('combobox').filter({ hasText: 'Client Name' }).click();

        await this.page.getByPlaceholder('Search Client...').fill(client);

        await this.page.getByRole('option', { name: client }).first().click();

        // Dropdown close
        await this.page.keyboard.press('Escape');

        console.log(`Client Selected : ${client}`);
    }


    async downloadUserProductionReport(): Promise<string> {
        return await this.downloadCSV();
    }

    // browserclose() {
    //     this.page.context().browser()?.close();
    // }

}





