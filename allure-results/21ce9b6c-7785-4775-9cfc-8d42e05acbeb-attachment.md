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
Error: locator.fill: Test timeout of 30000ms exceeded.
Call log:
  - waiting for getByLabel('Username')

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e6]:
    - img "BrowserStack" [ref=e8]
    - generic [ref=e9]:
      - generic [ref=e12]:
        - generic [ref=e13]: Select Username
        - textbox [ref=e16]
      - generic [ref=e24]:
        - generic [ref=e25]: Select Password
        - textbox [ref=e28]
      - button "Log In" [ref=e34] [cursor=pointer]
  - alert [ref=e35]
```

# Test source

```ts
  1 | import {test, expect} from '@playwright/test';
  2 | 
  3 | test("BStack purchase flow", async({page}) => {
  4 |         page.goto("https://bstackdemo.com/signin",{waitUntil:  "domcontentloaded"});
> 5 |         await page.getByLabel("Username").fill("demouser");
    |                                           ^ Error: locator.fill: Test timeout of 30000ms exceeded.
  6 | });
```