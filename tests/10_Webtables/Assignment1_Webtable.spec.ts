import {test,expect} from '@playwright/test'

test('Finding Kabir Khan from a web table', async({page}) => {
    await page.goto("https://app.thetestingacademy.com/playwright/webtable");
    const rowKabir = page.locator("table tr").filter({hasText: "Kabir.Khan"});
    rowKabir.locator("//td[1]/input").check();
    await page.pause();
});