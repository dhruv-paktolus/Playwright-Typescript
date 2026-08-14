# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\listPage.spec.ts >> List Page
- Location: tests\listPage.spec.ts:18:5

# Error details

```
Error: locator.click: Target page, context or browser has been closed
Call log:
  - waiting for getByRole('button', { name: 'Projects' })

```

# Test source

```ts
  1   | import { Page } from "@playwright/test";
  2   | import { BasePage } from './basePage';
  3   | 
  4   | export class listPage extends BasePage {
  5   | 
  6   |     constructor(page: Page) {
  7   |         super(page);
  8   |     }
  9   | 
  10  |     async openProject() {
  11  | 
  12  |         // Sidebar toggle
  13  |         await this.page.getByRole('button').nth(4).click();
  14  | 
> 15  |         await this.page.getByRole('button', { name: 'Projects' }).click();
      |                                                                   ^ Error: locator.click: Target page, context or browser has been closed
  16  | 
  17  |         await this.page.getByRole('link', { name: 'List' }).click();
  18  | 
  19  |         await this.page.waitForTimeout(4000);
  20  | 
  21  |         await this.page.getByRole('complementary').getByRole('button').filter({ hasText: /^$/ }).click();
  22  | 
  23  |         await this.page.waitForTimeout(6000);
  24  | 
  25  |     }
  26  | 
  27  |     async clearFilter(testId: string) {
  28  | 
  29  |         const clearIcon = this.page
  30  |             .getByTestId(testId)
  31  |             .locator('[data-testid="clear-icon"]');
  32  | 
  33  |         if (await clearIcon.count() > 0) {
  34  | 
  35  |             await clearIcon.click();
  36  | 
  37  |             console.log(`${testId} Cleared`);
  38  | 
  39  |             await this.page.waitForTimeout(1000);
  40  | 
  41  |         } else {
  42  | 
  43  |             console.log(`${testId} Already Empty`);
  44  |         }
  45  |     }
  46  | 
  47  | 
  48  |     async selectClientFilter(client: string) {
  49  |         const chipButton = this.page.locator(`div[title="${client}"] button`);
  50  | 
  51  |         if (await chipButton.isVisible()) {
  52  |             await chipButton.click();
  53  |             console.log(`${client} Removed`);
  54  |             await this.page.waitForTimeout(1000);
  55  |         }
  56  | 
  57  |         await this.page.getByRole('combobox').filter({ hasText: 'Client Name' }).click();
  58  | 
  59  |         await this.page.getByPlaceholder('Search Client...').fill(client);
  60  | 
  61  |         await this.page.getByRole('option', { name: client }).first().click();
  62  | 
  63  |         // Dropdown close
  64  |         await this.page.keyboard.press('Escape');
  65  | 
  66  |         console.log(`Client Selected : ${client}`);
  67  |     }
  68  | 
  69  |     async openEdit() {
  70  | 
  71  |         // Edit button
  72  |         await this.page.getByRole('button', { name: 'Edit' }).click();
  73  | 
  74  |     }
  75  | 
  76  |     async selectProjectType(project: string) {
  77  | 
  78  |         const projectType = this.page.getByRole('combobox', {
  79  |             name: 'Project Type'
  80  |         });
  81  | 
  82  |         await projectType.waitFor({ state: 'visible' });
  83  | 
  84  |         await projectType.click();
  85  | 
  86  |         await this.page.getByRole('option', {
  87  |             name: project,
  88  |             exact: true
  89  |         }).click();
  90  | 
  91  |         //await this.page.keyboard.press('Escape');
  92  | 
  93  |         console.log(`Project Type Selected : ${project}`);
  94  |     }
  95  | 
  96  |     async selectIndustryType(industry: string) {
  97  | 
  98  |         const IndustryType = this.page.getByRole('combobox', {
  99  |             name: 'Industry Type'
  100 |         });
  101 | 
  102 |         await IndustryType.waitFor({ state: 'visible' });
  103 | 
  104 |         await IndustryType.click();
  105 | 
  106 |         await this.page.getByRole('option', {
  107 |             name: industry,
  108 |             exact: true
  109 |         }).click();
  110 | 
  111 |         //await this.page.keyboard.press('Escape');
  112 | 
  113 |         console.log(`Industry Type Selected : ${industry}`);
  114 |     }
  115 |     async selectServiceLine(service: string) {
```