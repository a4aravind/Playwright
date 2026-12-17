import { test, expect } from '@playwright/test';

test('Verify DropDowns', async ({ page }) => {
   await page.goto("https://the-internet.herokuapp.com/dropdown");
   await page.selectOption("#dropdown","Option 2");
   await page.pause();
});