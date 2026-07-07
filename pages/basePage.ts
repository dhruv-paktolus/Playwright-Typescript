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

        if (count > 0) {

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

        // Dashboard + FTE dono ke liye
        const searchProject = this.page.locator('input[placeholder*="Search Project"]');

        await expect(searchProject).toBeVisible();

        await searchProject.fill(project);

        await this.page.getByRole('option', {
            name: project,
            exact: true
        }).click();

        console.log(`Project Selected : ${project}`);
    }

    async downloadCSV(downloadIndex: number = 0): Promise<string> {

        const downloadPromise = this.page.waitForEvent('download');

        await this.page.locator('svg.lucide-download').nth(downloadIndex).click();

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