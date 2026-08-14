import { Page } from "@playwright/test";
import { BasePage } from './basePage';

export class listPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    async openProject() {

        // Sidebar toggle
        await this.page.getByRole('button').nth(4).click();

        await this.page.getByRole('button', { name: 'Projects' }).click();

        await this.page.getByRole('link', { name: 'List' }).click();

        await this.page.waitForTimeout(4000);

        await this.page.getByRole('complementary').getByRole('button').filter({ hasText: /^$/ }).click();

        await this.page.waitForTimeout(6000);

    }

    async clearFilter(testId: string) {

        const clearIcon = this.page
            .getByTestId(testId)
            .locator('[data-testid="clear-icon"]');

        if (await clearIcon.count() > 0) {

            await clearIcon.click();

            console.log(`${testId} Cleared`);

            await this.page.waitForTimeout(1000);

        } else {

            console.log(`${testId} Already Empty`);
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

    async openEdit() {

        // Edit button
        await this.page.getByRole('button', { name: 'Edit' }).click();

    }

    async selectProjectType(project: string) {

        const projectType = this.page.getByRole('combobox', {
            name: 'Project Type'
        });

        await projectType.waitFor({ state: 'visible' });

        await projectType.click();

        await this.page.getByRole('option', {
            name: project,
            exact: true
        }).click();

        //await this.page.keyboard.press('Escape');

        console.log(`Project Type Selected : ${project}`);
    }

    async selectIndustryType(industry: string) {

        const IndustryType = this.page.getByRole('combobox', {
            name: 'Industry Type'
        });

        await IndustryType.waitFor({ state: 'visible' });

        await IndustryType.click();

        await this.page.getByRole('option', {
            name: industry,
            exact: true
        }).click();

        //await this.page.keyboard.press('Escape');

        console.log(`Industry Type Selected : ${industry}`);
    }
    async selectServiceLine(service: string) {

        const ServiceLine = this.page.getByRole('combobox', {
            name: 'Service Line'
        });

        await ServiceLine.waitFor({ state: 'visible' });

        await ServiceLine.click();

        await this.page.getByRole('option', {
            name: service,
            exact: true
        }).click();

        //await this.page.keyboard.press('Escape');

        console.log(`Service Line Selected : ${service}`);
    }


    async clearTechStack() {

        const clearIcon = this.page
            .locator('label:has-text("Tech Stack")')
            .locator('..')
            .locator('[data-testid="clear-icon"]');

        if (await clearIcon.isVisible().catch(() => false)) {

            await clearIcon.click();

            console.log("Tech Stack Cleared");

            await this.page.waitForTimeout(1000);
        }
    }


    async selectTechStack(tech: string) {

        await this.page
            .locator('label:has-text("Tech Stack")')
            .locator('..')
            .getByRole('button')
            .click();

        await this.page.getByRole('option', {
            name: tech,
            exact: true
        }).click();

        // Dropdown close
        await this.page.keyboard.press('Escape');

        console.log(`Tech Stack Selected : ${tech}`);
    }


    async addNotes(note: string) {
        await this.page.getByRole('button', { name: 'Add' }).click();
        await this.page.getByPlaceholder('Write a note...').fill(note);
    }


    async clickSave() {

        const saveButton = this.page.getByRole('button', {
            name: 'Save',
            exact: true
        });

        await saveButton.scrollIntoViewIfNeeded();

        await saveButton.waitFor({ state: 'visible' });

        await saveButton.click();

        console.log("Save Button Clicked");
    }


    // async clearBillingFilter() {

    //     const clearIcons = this.page.getByTestId('clear-icon');

    //     const count = await clearIcons.count();

    //     console.log('Clear Icons Count:', count);

    //     if (count > 1) {

    //         // Client filter ka cross button
    //         await clearIcons.nth(1).click();

    //         console.log('Billing Filter Cleared');

    //         await this.page.waitForTimeout(1000);
    //     }
    // }

    // async billingProject(billing : string) {

    //     const billingFilter = this.page
    //         .getByRole('combobox')
    //         .filter({ hasText: 'Billing Type' });

    //     await billingFilter.click();

    //     const searchBilling = this.page.getByPlaceholder('Search Billing type...');

    //     await searchBilling.waitFor({ state: 'visible' });

    //     await searchBilling.fill(billing);

    //     await this.page.getByRole('option', {
    //         name: billing,
    //         exact: true
    //     }).first().click();

    //     // Dropdown close
    //     await this.page.keyboard.press('Escape');

    //     console.log(`Billing Type Selected : ${billing}`);
    // }


    async downloadlistReport(): Promise<string> {
        return await this.downloadCSV();

    }

    // browserclose() {
    //     this.page.context().browser()?.close();
    // }


}
