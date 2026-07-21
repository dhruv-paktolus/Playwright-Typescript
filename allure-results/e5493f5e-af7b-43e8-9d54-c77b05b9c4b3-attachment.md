# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\detailReport.spec.ts >> Detail Report
- Location: tests\detailReport.spec.ts:15:5

# Error details

```
Error: page.waitForLoadState: Target page, context or browser has been closed
```

# Test source

```ts
  1  | import { Page } from '@playwright/test';
  2  | 
  3  | export class LoginPage {
  4  | 
  5  |     constructor(private page: Page) { }
  6  | 
  7  |     async navigate() {
  8  | 
  9  |         console.log("Opening URL:", process.env.BASE_URL);
  10 | 
  11 |         await this.page.goto(process.env.BASE_URL!);
  12 |     }
  13 | 
  14 |     async login(username: string, password: string) {
  15 | 
  16 |         await this.page.locator('[name="email"]').fill(username);
  17 | 
  18 |         await this.page.locator('[name="password"]').fill(password);
  19 | 
  20 |         await this.page.getByRole('button', { name: 'Log in' }).click();
  21 | 
> 22 |         await this.page.waitForLoadState('networkidle');
     |                         ^ Error: page.waitForLoadState: Target page, context or browser has been closed
  23 | 
  24 |         console.log('====================================');
  25 |         console.log('Current URL :', this.page.url());
  26 |         console.log('====================================');
  27 |     }
  28 | 
  29 |     async logout() {
  30 |         await this.page.getByRole('button').nth(4).click();
  31 | 
  32 |         // Logout click
  33 |         await this.page.getByRole('button', { name: 'Log out' }).click();
  34 | 
  35 | 
  36 |         await this.page.waitForLoadState('networkidle');
  37 | 
  38 |         console.log("Logout Successful");
  39 | 
  40 |     }
  41 | 
  42 | }
```