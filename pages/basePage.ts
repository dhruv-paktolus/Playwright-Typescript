import { expect, Page } from '@playwright/test';
import path from 'path';


export class BasePage {

    constructor(protected page: Page) { }

    // ===============================
    // Date Filter
    // ===============================

    async selectDateFilter() {

        await this.page.locator('#date').click();

        await this.page.getByRole('button', {
            name: 'Last Month',
            //name: 'This Month',
            exact: true
        }).click();

        console.log("Date Filter Selected");

        await this.page.waitForTimeout(1000);
    }

    // ===============================
    // User Filter
    // ===============================

    async clearUserFilter() {

        const clearIcons = this.page.getByTestId('clear-icon');

        const count = await clearIcons.count();

        if (count > 1) {

            await clearIcons.first().click();

            console.log("User Filter Cleared");
        }
    }

    async selectUser(userName: string) {

        await this.page.getByText('Username').click();

        await this.page.getByPlaceholder('Search User...').fill(userName);

        await this.page.waitForTimeout(1000);

        await this.page.getByRole('option', {
            name: userName,
            exact: true
        }).click();

        console.log(`User Selected : ${userName}`);
    }

    // ===============================
    // Project Filter
    // ===============================

    async clearProjectsFilter() {

        const clearIcons = this.page.getByTestId('clear-icon');

        const count = await clearIcons.count();

        if (count > 1) {

            await clearIcons.nth(1).click();

            console.log("Project Filter Cleared");
        }
    }

    async selectProjects(project: string) {

        const projectChip = this.page.locator(`div[title="${project}"] button`);

        if (await projectChip.isVisible().catch(() => false)) {
            await projectChip.click();
            console.log(`${project} Removed`);
            await this.page.waitForTimeout(1000);
        }

        await this.page.locator('button:has-text("Projects")').click();


        const searchProject = this.page.locator('input[placeholder*="Search Project"]');

        await expect(searchProject).toBeVisible();

        await searchProject.fill(project);

        await this.page.getByRole('option', {
            name: project,
            exact: true
        }).click();

        console.log(`Project Selected : ${project}`);
    }

    async clearBillingFilter() {

        const clearIcons = this.page.getByTestId('clear-icon');

        const count = await clearIcons.count();

        console.log('Clear Icons Count:', count);

        if (count > 1) {

            // Client filter ka cross button
            await clearIcons.nth(1).click();

            console.log('Billing Filter Cleared');

            await this.page.waitForTimeout(1000);
        }
    }

    async selectBillingFilter(billing: string) {

        const billingFilter = this.page
            .getByRole('combobox')
            .filter({ hasText: 'Billing Type' });

        await billingFilter.click();

        const searchBilling = this.page.getByPlaceholder('Search Billing type...');

        await searchBilling.waitFor({ state: 'visible' });

        await searchBilling.fill(billing);

        await this.page.getByRole('option', {
            name: billing,
            exact: true
        }).first().click();

        // Dropdown close
        await this.page.keyboard.press('Escape');

        console.log(`Billing Type Selected : ${billing}`);
    }

    async clearcsmFilter() {

        const clearIcons = this.page.getByTestId('clear-icon');

        const count = await clearIcons.count();

        console.log('Clear Icons Count:', count);

        if (count > 1) {

            // Client filter ka cross button
            await clearIcons.nth(1).click();

            console.log('Client Filter Cleared');

            await this.page.waitForTimeout(1000);
        }
    }

    async selectCSMFilter(CSM: string) {

        const csmFilter = this.page
            .getByRole('combobox')
            .filter({ hasText: 'CSM' });

        await csmFilter.click();

        const searchCSM = this.page.getByPlaceholder('Search CSM...');

        await searchCSM.waitFor({ state: 'visible' });

        await searchCSM.fill(CSM);

        await this.page.getByRole('option', {
            name: CSM,
            exact: true
        }).first().click();

        // Dropdown close
        await this.page.keyboard.press('Escape');

        console.log(`CSM Selected : ${CSM}`);

    }

    async clearStatusFilter() {

        const statusFilter = this.page
            .getByRole('combobox')
            .filter({ hasText: 'Status' });

        const clearIcon = statusFilter.locator('[data-testid="clear-icon"]');

        if (await clearIcon.count() > 0) {

            await clearIcon.click();

            console.log("Status Filter Cleared");

            await this.page.waitForTimeout(4000);

        } else {

            console.log("Status Filter Already Empty");
        }
    }

    async selectStatus(status: string) {

        await this.page
            .getByRole('combobox')
            .filter({ hasText: 'Status' })
            .click();

        await this.page.getByRole('option', {
            name: status,
            exact: true
        }).click();

        // Dropdown close
        // await this.page.keyboard.press('Escape');

        console.log(`Status Selected : ${status}`);
    }
    


    async clearAllFilters() {

        while (true) {

            const clearIcons = this.page.getByTestId("clear-icon");

            const count = await clearIcons.count();

            if (count === 0) {
                break;
            }

            await clearIcons.first().click();

            // Wait for UI update after removing one filter
            await this.page.waitForTimeout(1000);
        }

        console.log("All Filters Cleared");
    }

    async downloadCSV(downloadIndex: number = 0): Promise<string> {

        const downloadButton = this.page
            .locator('button:has(svg.lucide-download)')
            .nth(downloadIndex);

        await downloadButton.waitFor({
            state: 'visible'
        });

        await downloadButton.scrollIntoViewIfNeeded();

        const downloadPromise = this.page.waitForEvent('download');

        await downloadButton.click();

        const download = await downloadPromise;

        const downloadPath = path.join(
            process.cwd(),
            'downloads',
            download.suggestedFilename()
        );


        await download.saveAs(downloadPath);

        console.log(`CSV Downloaded : ${download.suggestedFilename()}`);

        return downloadPath;
    }

}