# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: 06_Playwright_Locators\Assignment_BStackDemo.spec.ts >> BStack purchase flow
- Location: tests\06_Playwright_Locators\Assignment_BStackDemo.spec.ts:3:1

# Error details

```
Test timeout of 30000ms exceeded.
```

```
Error: locator.click: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByRole('button', { name: 'Login' })

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - generic [ref=e6]:
    - img "BrowserStack" [ref=e8]
    - generic [ref=e9]:
      - generic [ref=e12]:
        - generic [ref=e13]: demouser
        - textbox [ref=e16]
      - generic [ref=e22]:
        - generic [ref=e23]:
          - generic [ref=e24]: option testingisfun99, selected.
          - generic [ref=e25]: 0 results available. Select is focused ,type to refine list, press Down to open the menu,
        - generic [ref=e27]:
          - generic [ref=e28]: testingisfun99
          - textbox [active] [ref=e31]
      - button "Log In" [ref=e37] [cursor=pointer]
  - alert [ref=e38]
```

# Test source

```ts
  1  | import {test, expect} from '@playwright/test';
  2  | 
  3  | test("BStack purchase flow", async({page}) => {
  4  |         await page.goto("https://bstackdemo.com/signin");
  5  |         await page.getByText("Username").click();
  6  |         await page.getByText("demouser", {exact: true}).click();
  7  | 
  8  |         await page.getByText("Password").click();
  9  |         await page.getByText("testingisfun99", {exact: true}).click();
  10 |         
> 11 |         await page.getByRole('button', {name: 'Login'}).click();
     |                                                         ^ Error: locator.click: Test timeout of 30000ms exceeded.
  12 |           
  13 |     
  14 |         await page.waitForTimeout(3000);  
  15 |         
  16 |         
  17 |         await page.pause(); 
  18 | 
  19 | });
```