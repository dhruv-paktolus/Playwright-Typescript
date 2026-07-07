import { expect, Page } from '@playwright/test';
import path from 'path';
import { BasePage } from './basePage';

export class dashboardFilters extends BasePage{

    constructor(page: Page) {
        super(page);
    }

    async selectclient(client: string) {

        const chipButton = this.page.locator(`div[title="${client}"] button`);

        if (await chipButton.isVisible()) {
            await chipButton.click();
            console.log(`${client} Removed`);
            await this.page.waitForTimeout(1000);
        }

        await this.page.getByText('Client Name').click();

        await this.page.getByPlaceholder('Search Client...').fill(client);

        await this.page.getByRole('option', { name: client }).first().click();

        console.log(`Client Selected : ${client}`);
    }

    async downloadHoursLoggedCSV(): Promise<string> {
    return await this.downloadCSV();
}


    async downloadTimeEntriesCSV(): Promise<string> {

    await this.page.getByRole('switch', { name: 'Daily Detail' }).click();

    return await this.downloadCSV(1);
}

    async clearUserFilter() {

        const clearIcons =
            this.page.getByTestId('clear-icon');

        const count =
            await clearIcons.count();

        if (count > 0) {

            await clearIcons.first().click();

            console.log('Filter Cleared');
        
        }
    }

}