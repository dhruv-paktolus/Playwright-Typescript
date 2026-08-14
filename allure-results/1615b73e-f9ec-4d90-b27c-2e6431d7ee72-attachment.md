# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: tests\fteReport.spec.ts >> FTE Report
- Location: tests\fteReport.spec.ts:18:5

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.click: Test timeout of 60000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Report' })

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - main [ref=e2]:
    - generic [ref=e4]:
      - img "Paktolus Logo" [ref=e6]
      - navigation [ref=e7]:
        - generic [ref=e8]:
          - img [ref=e9]
          - switch [ref=e15] [cursor=pointer]
          - img [ref=e16]
          - generic [ref=e18]: Toggle theme
        - heading "Hi, Dhruv" [level=1] [ref=e19]
        - generic [ref=e21]: D
    - generic [ref=e22]:
      - complementary [ref=e23]:
        - generic [ref=e27]:
          - generic [ref=e28]:
            - link [ref=e30] [cursor=pointer]:
              - /url: /dashboard
              - img [ref=e31]
            - heading [level=3] [ref=e38]:
              - button [ref=e39] [cursor=pointer]:
                - img [ref=e41]
                - img [ref=e45]
            - heading [level=3] [ref=e49]:
              - button [ref=e50] [cursor=pointer]:
                - img [ref=e52]
                - img [ref=e55]
            - link [ref=e58] [cursor=pointer]:
              - /url: /invoices
              - img [ref=e59]
            - link [ref=e64] [cursor=pointer]:
              - /url: /user-permissions
              - img [ref=e65]
            - link [ref=e78] [cursor=pointer]:
              - /url: /role
              - img [ref=e79]
            - link [ref=e83] [cursor=pointer]:
              - /url: /product-library
              - img [ref=e84]
            - link [ref=e88] [cursor=pointer]:
              - /url: /report-dashboard
              - img [ref=e89]
            - heading [level=3] [ref=e94]:
              - button [ref=e95] [cursor=pointer]:
                - img [ref=e97]
                - img [ref=e100]
          - button [ref=e102] [cursor=pointer]:
            - img [ref=e103]
        - button [ref=e107] [cursor=pointer]:
          - img [ref=e108]
      - main [ref=e110]:
        - heading "Dashboard" [level=1] [ref=e111]
        - generic [ref=e112]:
          - heading "Filters" [level=1] [ref=e113]
          - generic [ref=e114]:
            - button "Jul 01, 2026 - Jul 31, 2026" [ref=e115] [cursor=pointer]:
              - generic [ref=e116]: Jul 01, 2026 - Jul 31, 2026
              - img [ref=e117]
            - combobox [ref=e119] [cursor=pointer]:
              - generic [ref=e120]: Username
              - generic [ref=e121]:
                - generic [ref=e122]:
                  - generic [ref=e123]: "1"
                  - img [ref=e124]
                - img [ref=e127]
            - combobox [ref=e129] [cursor=pointer]:
              - generic [ref=e130]: Client Name
              - generic [ref=e131]:
                - generic [ref=e132]:
                  - generic [ref=e133]: "1"
                  - img [ref=e134]
                - img [ref=e137]
            - combobox [ref=e139] [cursor=pointer]:
              - generic [ref=e140]: Projects
              - generic [ref=e141]:
                - generic [ref=e142]:
                  - generic [ref=e143]: "1"
                  - img [ref=e144]
                - img [ref=e147]
            - combobox [ref=e149] [cursor=pointer]:
              - generic [ref=e150]: Task Label
              - img [ref=e152]
            - combobox [ref=e154] [cursor=pointer]:
              - generic [ref=e155]: Billing Type
              - img [ref=e157]
            - combobox [ref=e159] [cursor=pointer]:
              - generic [ref=e160]: Team
              - img [ref=e162]
          - generic [ref=e165]:
            - generic "Dhruv Jawkhedkar" [ref=e166]:
              - generic [ref=e167]: Dhruv Jawkhedkar
              - button [ref=e168] [cursor=pointer]:
                - img [ref=e169]
            - generic "BI Tool" [ref=e172]:
              - generic [ref=e173]: BI Tool
              - button [ref=e174] [cursor=pointer]:
                - img [ref=e175]
            - generic "Other - PK BI Tool" [ref=e178]:
              - generic [ref=e179]: Other - PK BI Tool
              - button [ref=e180] [cursor=pointer]:
                - img [ref=e181]
        - generic [ref=e184]:
          - generic [ref=e185]:
            - heading "Duration - Total Hours Logged" [level=5] [ref=e187]
            - heading "51:00" [level=1] [ref=e189]
          - generic [ref=e190]:
            - heading "Duration - Expected Working Hours" [level=5] [ref=e192]
            - heading "184:00" [level=1] [ref=e194]
          - generic [ref=e195]:
            - heading "Duration - Working Hours Logged" [level=5] [ref=e197]
            - heading "51:00" [level=1] [ref=e199]
          - generic [ref=e200]:
            - heading "Duration - Billable" [level=5] [ref=e202]
            - heading "19:00" [level=1] [ref=e204]
          - generic [ref=e205]:
            - heading "Duration - Non-Billable" [level=5] [ref=e207]
            - heading "32:00" [level=1] [ref=e209]
          - generic [ref=e210]:
            - heading "Duration - OOO" [level=5] [ref=e212]
            - heading "00:00" [level=1] [ref=e214]
          - generic [ref=e215]:
            - heading "Duration - Unutilized" [level=5] [ref=e217]
            - heading "00:00" [level=1] [ref=e219]
        - generic [ref=e220]:
          - generic [ref=e221]:
            - heading "Hours Logged Report" [level=3] [ref=e222]
            - button [ref=e223] [cursor=pointer]:
              - img [ref=e224]
          - generic [ref=e228]:
            - table [ref=e231]:
              - rowgroup [ref=e232]:
                - row "S# Date Email Name Total Hours Logged Expected Working Hours Working Hours logged Billable Non-Billable OOO Unutilized" [ref=e233]:
                  - columnheader "S#" [ref=e234]:
                    - generic [ref=e235]: S#
                  - columnheader "Date" [ref=e236]:
                    - generic [ref=e237]: Date
                  - columnheader "Email" [ref=e238]:
                    - button "Email" [active] [ref=e240] [cursor=pointer]:
                      - text: Email
                      - img [ref=e241]
                  - columnheader "Name" [ref=e244]:
                    - button "Name" [ref=e246] [cursor=pointer]:
                      - text: Name
                      - img [ref=e247]
                  - columnheader "Total Hours Logged" [ref=e250]:
                    - button "Total Hours Logged" [ref=e252] [cursor=pointer]:
                      - text: Total Hours Logged
                      - img [ref=e253]
                  - columnheader "Expected Working Hours" [ref=e256]:
                    - button "Expected Working Hours" [ref=e258] [cursor=pointer]:
                      - text: Expected Working Hours
                      - img [ref=e259]
                  - columnheader "Working Hours logged" [ref=e262]:
                    - button "Working Hours logged" [ref=e264] [cursor=pointer]:
                      - text: Working Hours logged
                      - img [ref=e265]
                  - columnheader "Billable" [ref=e268]:
                    - button "Billable" [ref=e270] [cursor=pointer]:
                      - text: Billable
                      - img [ref=e271]
                  - columnheader "Non-Billable" [ref=e274]:
                    - button "Non-Billable" [ref=e276] [cursor=pointer]:
                      - text: Non-Billable
                      - img [ref=e277]
                  - columnheader "OOO" [ref=e280]:
                    - button "OOO" [ref=e282] [cursor=pointer]:
                      - text: OOO
                      - img [ref=e283]
                  - columnheader "Unutilized" [ref=e286]:
                    - button "Unutilized" [ref=e288] [cursor=pointer]:
                      - text: Unutilized
                      - img [ref=e289]
              - rowgroup [ref=e292]:
                - row "1 Jul 01, 2026 - Jul 31, 2026 dhruvj@paktolus.com Dhruv Jawkhedkar 51:00 (27.72%) 184:00 51:00 (27.72%) 19:00 (37.25%) 32:00 (62.75%) 00:00 (0%) 00:00 (0%)" [ref=e293]:
                  - cell "1" [ref=e294]
                  - cell "Jul 01, 2026 - Jul 31, 2026" [ref=e295]
                  - cell "dhruvj@paktolus.com" [ref=e296]
                  - cell "Dhruv Jawkhedkar" [ref=e297]
                  - cell "51:00 (27.72%)" [ref=e298]:
                    - generic [ref=e299]: 51:00 (27.72%)
                  - cell "184:00" [ref=e300]
                  - cell "51:00 (27.72%)" [ref=e301]:
                    - generic [ref=e302]: 51:00 (27.72%)
                  - cell "19:00 (37.25%)" [ref=e303]:
                    - generic [ref=e304]: 19:00 (37.25%)
                  - cell "32:00 (62.75%)" [ref=e305]:
                    - generic [ref=e306]: 32:00 (62.75%)
                  - cell "00:00 (0%)" [ref=e307]:
                    - generic [ref=e308]: 00:00 (0%)
                  - cell "00:00 (0%)" [ref=e309]:
                    - generic [ref=e310]: 00:00 (0%)
            - generic [ref=e311]:
              - generic [ref=e312]:
                - button [disabled]:
                  - img
                - generic [ref=e314]:
                  - button "1" [disabled]
                - button [disabled]:
                  - img
              - generic [ref=e315]:
                - generic [ref=e316]:
                  - generic [ref=e317]: "Rows per page:"
                  - combobox [ref=e318] [cursor=pointer]:
                    - generic: "10"
                    - img [ref=e319]
                - generic [ref=e321]: 1 - 1 of 1
        - generic [ref=e322]:
          - generic [ref=e324]:
            - heading "% of hours by User" [level=4] [ref=e327]
            - generic [ref=e331]:
              - img [ref=e332]:
                - generic [ref=e333]:
                  - img [ref=e336]
                  - generic [ref=e339]: 100%
              - list [ref=e341]:
                - listitem [ref=e342]:
                  - img [ref=e343]
                  - generic [ref=e345]: Dhruv Jawkhedkar
          - generic [ref=e347]:
            - generic [ref=e349]:
              - heading "% of hours by Project" [level=4] [ref=e350]
              - button [ref=e352] [cursor=pointer]:
                - img [ref=e353]
            - generic [ref=e358]:
              - img [ref=e359]:
                - generic [ref=e360]:
                  - img [ref=e363]
                  - generic [ref=e366]: 100%
              - list [ref=e368]:
                - listitem [ref=e369]:
                  - img [ref=e370]
                  - generic [ref=e372]: Other - PK BI Tool
          - generic [ref=e374]:
            - heading "% of hours by Service" [level=4] [ref=e377]
            - generic [ref=e381]:
              - img [ref=e382]:
                - generic [ref=e383]:
                  - generic [ref=e384]:
                    - img [ref=e386]
                    - img [ref=e388]
                    - img [ref=e390]
                  - generic [ref=e391]:
                    - generic [ref=e393]: 26%
                    - generic [ref=e395]: 47%
                    - generic [ref=e397]: 27%
              - list [ref=e399]:
                - listitem [ref=e400]:
                  - img [ref=e401]
                  - generic [ref=e403]: qa/testing
                - listitem [ref=e404]:
                  - img [ref=e405]
                  - generic [ref=e407]: qa-testing
                - listitem [ref=e408]:
                  - img [ref=e409]
                  - generic [ref=e411]: N/A
          - generic [ref=e413]:
            - heading "% of hours by Billable/Non-billable" [level=4] [ref=e416]
            - generic [ref=e420]:
              - img [ref=e421]:
                - generic [ref=e422]:
                  - generic [ref=e423]:
                    - img [ref=e425]
                    - img [ref=e427]
                  - generic [ref=e428]:
                    - generic [ref=e430]: 37%
                    - generic [ref=e432]: 63%
              - list [ref=e434]:
                - listitem [ref=e435]:
                  - img [ref=e436]
                  - generic [ref=e438]: Billable
                - listitem [ref=e439]:
                  - img [ref=e440]
                  - generic [ref=e442]: Non-Billable
          - generic [ref=e443]:
            - generic [ref=e444]:
              - heading "Internal vs External Meeting Time" [level=4] [ref=e447]
              - generic [ref=e451]:
                - img [ref=e452]:
                  - img [ref=e456]
                - list [ref=e458]:
                  - listitem [ref=e459]:
                    - img [ref=e460]
                    - generic [ref=e463]: N/A (1h - Infinity%)
            - generic [ref=e465]:
              - generic [ref=e466]: Meeting Hours Logged
              - generic [ref=e469]: 0.00% (0m) meeting time out of total logged time (51h)
              - generic [ref=e470]:
                - generic [ref=e471]: "Internal: 0.0%"
                - generic [ref=e472]: "External: 0.0%"
        - generic [ref=e474]:
          - generic [ref=e475]:
            - heading "Hours per Client per Label" [level=1] [ref=e476]
            - button [ref=e478] [cursor=pointer]:
              - img [ref=e479]
          - img [ref=e483]:
            - generic [ref=e487]:
              - generic [ref=e490]: BI Tool
              - generic [ref=e491]: Clients
            - generic [ref=e492]:
              - generic [ref=e493]:
                - generic [ref=e495]: "0"
                - generic [ref=e497]: "15"
                - generic [ref=e499]: "30"
                - generic [ref=e501]: "45"
                - generic [ref=e503]: "60"
              - generic [ref=e504]: Hours
        - generic [ref=e520]:
          - generic [ref=e521]:
            - heading "Time Entries" [level=3] [ref=e522]
            - generic [ref=e523]:
              - generic [ref=e524]: Daily
              - switch "Daily Detail" [ref=e525] [cursor=pointer]
              - generic [ref=e526]: Detail
          - generic [ref=e528]:
            - table [ref=e530]:
              - rowgroup [ref=e531]:
                - row "Person TOTAL Wed, 1 Thu, 2 Fri, 3 Sat, 4 Sun, 5 Mon, 6 Tue, 7 Wed, 8 Thu, 9 Fri, 10 Sat, 11 Sun, 12 Mon, 13 Tue, 14 Wed, 15 Thu, 16 Fri, 17 Sat, 18 Sun, 19 Mon, 20 Tue, 21 Wed, 22 Thu, 23 Fri, 24 Sat, 25 Sun, 26 Mon, 27 Tue, 28 Wed, 29 Thu, 30 Fri, 31" [ref=e532]:
                  - columnheader "Person" [ref=e533]
                  - columnheader "TOTAL" [ref=e534]
                  - columnheader "Wed, 1" [ref=e535]
                  - columnheader "Thu, 2" [ref=e536]
                  - columnheader "Fri, 3" [ref=e537]
                  - columnheader "Sat, 4" [ref=e538]
                  - columnheader "Sun, 5" [ref=e539]
                  - columnheader "Mon, 6" [ref=e540]
                  - columnheader "Tue, 7" [ref=e541]
                  - columnheader "Wed, 8" [ref=e542]
                  - columnheader "Thu, 9" [ref=e543]
                  - columnheader "Fri, 10" [ref=e544]
                  - columnheader "Sat, 11" [ref=e545]
                  - columnheader "Sun, 12" [ref=e546]
                  - columnheader "Mon, 13" [ref=e547]
                  - columnheader "Tue, 14" [ref=e548]
                  - columnheader "Wed, 15" [ref=e549]
                  - columnheader "Thu, 16" [ref=e550]
                  - columnheader "Fri, 17" [ref=e551]
                  - columnheader "Sat, 18" [ref=e552]
                  - columnheader "Sun, 19" [ref=e553]
                  - columnheader "Mon, 20" [ref=e554]
                  - columnheader "Tue, 21" [ref=e555]
                  - columnheader "Wed, 22" [ref=e556]
                  - columnheader "Thu, 23" [ref=e557]
                  - columnheader "Fri, 24" [ref=e558]
                  - columnheader "Sat, 25" [ref=e559]
                  - columnheader "Sun, 26" [ref=e560]
                  - columnheader "Mon, 27" [ref=e561]
                  - columnheader "Tue, 28" [ref=e562]
                  - columnheader "Wed, 29" [ref=e563]
                  - columnheader "Thu, 30" [ref=e564]
                  - columnheader "Fri, 31" [ref=e565]
              - rowgroup [ref=e566]:
                - row "DJ Dhruv Jawkhedkar 51:00:00" [ref=e567] [cursor=pointer]:
                  - cell "DJ Dhruv Jawkhedkar" [ref=e568]:
                    - generic [ref=e569]:
                      - generic [ref=e571]: DJ
                      - text: Dhruv Jawkhedkar
                  - cell "51:00:00" [ref=e572]
                  - cell [ref=e573]
                  - cell [ref=e577]
                  - cell [ref=e581]
                  - cell [ref=e585]
                  - cell [ref=e588]
                  - cell [ref=e591]
                  - cell [ref=e595]
                  - cell [ref=e599]
                  - cell [ref=e603]
                  - cell [ref=e607]
                  - cell [ref=e611]
                  - cell [ref=e614]
                  - cell [ref=e617]
                  - cell [ref=e621]
                  - cell [ref=e625]
                  - cell [ref=e629]
                  - cell [ref=e633]
                  - cell [ref=e637]
                  - cell [ref=e640]
                  - cell [ref=e643]
                  - cell [ref=e647]
                  - cell [ref=e650]
                  - cell [ref=e654]
                  - cell [ref=e658]
                  - cell [ref=e661]
                  - cell [ref=e664]
                  - cell [ref=e667]
                  - cell [ref=e670]
                  - cell [ref=e673]
                  - cell [ref=e677]
                  - cell [ref=e681]
            - generic [ref=e685]:
              - generic [ref=e686]:
                - button [disabled]:
                  - img
                - generic [ref=e688]:
                  - button "1" [disabled]
                - button [disabled]:
                  - img
              - generic [ref=e689]:
                - generic [ref=e690]:
                  - generic [ref=e691]: "Rows per page:"
                  - combobox [ref=e692] [cursor=pointer]:
                    - generic: "10"
                    - img [ref=e693]
                - generic [ref=e695]: 1 - 1 of 1
  - alert [ref=e696]
  - generic [ref=e697]: "0"
```

# Test source

```ts
  1  |     import { Page } from '@playwright/test';
  2  |     import { BasePage } from './basePage';
  3  | 
  4  | 
  5  |     export class fteReport extends BasePage {
  6  | 
  7  |         constructor(page: Page) {
  8  |             super(page);
  9  |         }
  10 | 
  11 |         async openReport() {
  12 | 
  13 |             // Sidebar toggle
  14 |             await this.page.getByRole('button').nth(4).click();
  15 | 
> 16 |             await this.page.getByRole('button', { name: 'Report' }).click();
     |                                                                     ^ Error: locator.click: Test timeout of 60000ms exceeded.
  17 | 
  18 |             await this.page.getByRole('link', { name: 'FTE Report' }).click();
  19 | 
  20 |             await this.page.getByRole('complementary').getByRole('button').filter({ hasText: /^$/ }).click();
  21 | 
  22 |             await this.page.waitForTimeout(6000);
  23 | 
  24 |         }
  25 | 
  26 |         async downloadFTEReport(): Promise<string> {
  27 |             return await this.downloadCSV();
  28 |         }
  29 | 
  30 | 
  31 |     }
  32 | 
```