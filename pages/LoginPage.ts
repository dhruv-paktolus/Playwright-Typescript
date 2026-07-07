import { Page } from '@playwright/test';

export class LoginPage {

    constructor(private page: Page) {}

    async navigate() {

        console.log("Opening URL:", process.env.BASE_URL);

        await this.page.goto(process.env.BASE_URL!);
    }

     async login(username: string, password: string) {

    await this.page.locator('[name="email"]').fill(username);

    await this.page.locator('[name="password"]').fill(password);

    await this.page.getByRole('button', { name: 'Log in' }).click();

    await this.page.waitForLoadState('networkidle');

    console.log('====================================');
    console.log('Current URL :', this.page.url());
    //console.log('Login Success');

    if (this.page.url().includes('/dashboard')) {

        console.log('Login Success');

    } else {
        
        console.log('Login Failed');
    }
    console.log('====================================');

     }

    async logout(){
    await this.page.getByRole('button').nth(4).click();

    // Logout click
    await this.page.getByRole('button', { name: 'Log out' }).click();

    
    await this.page.waitForLoadState('networkidle');

    console.log("Logout Successful");

}

}