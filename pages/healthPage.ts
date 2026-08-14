import { Page } from "@playwright/test";
import { BasePage } from './basePage';
import * as fs from "fs";
import * as path from "path";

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

        await this.page.getByRole('button', {
            name: 'July',
            exact: true
        }).click();

        await this.page.waitForTimeout(3000);

        await this.page.getByRole('button', { name: 'July', exact: true }).click();

        // Dropdown close
        await this.page.keyboard.press('Escape');

    }

    async clearOverageFilter() {

        const overageButton = this.page
            .getByRole('button', { name: 'Overage' });

        const className = await overageButton.getAttribute('class');

        if (className?.includes('styles_active')) {

            await overageButton.click();

            console.log("Overage Filter Cleared");
        } else {

            console.log("Overage Filter Already Cleared");
        }
    }

    async clearNoAllocationFilter() {

        const noAllocationButton = this.page
            .getByRole('button', { name: 'No Allocation' });

        const className = await noAllocationButton.getAttribute('class');

        if (className?.includes('styles_active')) {

            await noAllocationButton.click();

            console.log("No Allocation Filter Cleared");
        } else {

            console.log("No Allocation Filter Already Cleared");
        }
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


    async openOverage() {

        const overageButton = this.page.getByRole('button', {
            name: /Overage/
        });

        await overageButton.click();

        // Wait until Overage becomes active
        await this.page.waitForFunction(() => {
            const btn = [...document.querySelectorAll("button")]
                .find(b => b.textContent?.trim() === "Overage");

            return btn?.className.includes("styles_active");
        });

        console.log("Overage Opened");
    }


    async openNoAllocation() {

        const noAllocationButton = this.page.getByRole('button', {
            name: 'No Allocation',
            exact: true
        });

        await noAllocationButton.waitFor({
            state: 'visible'
        });

        await noAllocationButton.click();

        console.log('No Allocation Clicked');

        await this.page.waitForTimeout(2000);
    }


    async downloadhealthReport(): Promise<string> {

        return await this.downloadCSV();

    }

    async downloadOverageReport(): Promise<string> {

        const oldPath = await this.downloadCSV();

        const newPath = path.join(
            process.cwd(),
            "downloads",
            "Overage_Report.csv"
        );

        if (fs.existsSync(newPath)) {
            fs.unlinkSync(newPath);
        }

        fs.renameSync(oldPath, newPath);

        console.log("Overage Report Downloaded");

        return newPath;
    }

    async downloadNoAllocationReport(): Promise<string> {

        const oldPath = await this.downloadCSV();

        const newPath = path.join(
            process.cwd(),
            "downloads",
            "No_Allocation_Report.csv"
        );

        if (fs.existsSync(newPath)) {
            fs.unlinkSync(newPath);
        }

        fs.renameSync(oldPath, newPath);

        console.log("No Allocation Report Downloaded");

        return newPath;
    }

    async applyProjectFilter() {

        await this.selectProjects("Other - PK BI Tool");
        //await this.selectProjects("Project- Chemometric Algorithm");

        console.log("Project Filter Applied");

    }

    async openAddButton() {

        await this.page.getByTestId('add-button').click();
    }

    async clickNotes() {
        await this.page.getByRole('tab', { name: 'Notes' }).click();

    }

    async clickDetails() {
        await this.page.getByRole('tab', { name: 'Details' }).click();

    }

    async clickTotalTimeExpended() {
        await this.page.getByRole('tab', { name: 'Total Time Expended' }).click();

    }

    async clickAuditLog() {
        await this.page.getByRole('tab', { name: 'Audit Log' }).click();
    }

    async clickCloseButton() {
        await this.page.getByRole('button').first().click();
    }

    // browserclose() {
    //     this.page.context().browser()?.close();
    // }

}
