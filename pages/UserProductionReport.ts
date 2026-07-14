import { Page } from '@playwright/test'


export class UserProductionReport {

    constructor(private page: Page) { }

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

        console.log(`Client Selected : ${client}`);
    }

    async clearProjectsFilter() {

        const clearIcons = this.page.getByRole('button').filter({ hasText: /^$/ }).nth(4);

        const count = await clearIcons.count();

        console.log('Clear Icons Count:', count);

        if (count > 1) {

            // Client filter ka cross button
            await clearIcons.nth(1).click();

            console.log('Project Filter Cleared');

            await this.page.waitForTimeout(1000);
        }

    }

    async selectProjects(project: string) {

    const projectFilter = this.page
        .getByRole('combobox')
        .filter({ hasText: 'Projects' });

    await projectFilter.click();

    const searchProject = this.page.getByPlaceholder('Search Project...');

    await searchProject.waitFor({ state: 'visible' });

    await searchProject.fill(project);

    await this.page.getByRole('option', {
        name: project,
        exact: true
    }).first().click();

    // Dropdown close
    await this.page.keyboard.press('Escape');

    console.log(`Project Selected : ${project}`);
}


    async clearUserFilter() {

        const clearIcons = this.page.getByTestId('clear-icon');

        const count = await clearIcons.count();

        if (count > 1) {

            await clearIcons.first().click();

            console.log("Username Filter Cleared");
        }
    }


    async selectUser(userName: string) {

        await this.page.getByText('Username').click();

        await this.page
            .getByPlaceholder('Search User...').fill(userName);

        await this.page.waitForTimeout(2000);

        await this.page.getByRole('option', {
            name: userName,
            exact: true
        }).click();

        console.log(`User Selected : ${userName}`);

    }



}





