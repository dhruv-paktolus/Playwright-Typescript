import { Page } from "@playwright/test";
import { BasePage } from './basePage';

export class healthPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    async openProject() {

        // Sidebar toggle
        await this.page.getByRole('button').nth(4).click();

        await this.page.getByRole('button', { name: 'Projects' }).click();

        await this.page.getByRole('link', { name: 'Health' }).click();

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

        await this.page.getByRole('button', { name: 'June', exact: true }).click();

        // Dropdown close
        await this.page.keyboard.press('Escape');

    }

    async clearClientFilter() {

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

    async clearIndustryType() {

        const clearIcon = this.page
            .locator('button:has(label:text("IndustryType")) [data-testid="clear-icon"]');

        if (await clearIcon.count() > 0) {

            await clearIcon.click();

            console.log("Industry Type Cleared");

            await this.page.waitForTimeout(1000);
        }
    }

    async selectIndustry(industry: string) {

        await this.page
            .getByRole('combobox')
            .filter({ hasText: 'Industry' })
            .click();

        await this.page.getByRole('option', {
            name: industry,
            exact: true
        }).click();

        console.log(`Industry Selected : ${industry}`);
    }

    async clearProjectType() {

        const clearIcon = this.page
            .locator('button:has(label:text("ProjectType")) [data-testid="clear-icon"]');

        if (await clearIcon.count() > 0) {

            await clearIcon.click();

            console.log("Project Type Cleared");

            await this.page.waitForTimeout(1000);
        }
    }

    async selectProjectType(project: string) {

        await this.page
            .getByRole('combobox')
            .filter({ hasText: 'Project Type' })
            .click();

        await this.page.getByRole('option', {
            name: project,
            exact: true
        }).click();

        console.log(`Project Type Selected : ${project}`);
    }


    async clearServiceLine() {

        const clearIcon = this.page
            .locator('button:has(label:text("ServiceLine")) [data-testid="clear-icon"]');

        if (await clearIcon.count() > 0) {

            await clearIcon.click();

            console.log("Service Line Cleared");

            await this.page.waitForTimeout(1000);
        }
    }

    async selectServiceLine(service: string) {

        await this.page
            .getByRole('combobox')
            .filter({ hasText: 'Service Line' })
            .click();

        await this.page.getByRole('option', {
            name: service,
            exact: true
        }).click();

        console.log(`Service Line Selected : ${service}`);
    }


    async clearTechStack() {

        const clearIcon = this.page
            .locator('button:has(label:text("Tech Stack")) [data-testid="clear-icon"]');

        if (await clearIcon.count() > 0) {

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

    async openOverage(){

        await this.page
        .getByRole('button',{name: ' Overage '})
        .click();
    }

    async openNoAllocation(){
        await this.page
        .getByRole('button',{name: ' No Allocation '})
        .click();

    }


    async downloadhealthReport(): Promise<string> {
        return await this.downloadCSV();
    }

     async downloadOverageReport(): Promise<string> {
        return await this.downloadCSV();
    }

    async downloadNoAllocationReport(): Promise<string> {
        return await this.downloadCSV();
    }

    // async openAddButton(){

    //     await this.page.getByTestId('add-button').click();




    


}
