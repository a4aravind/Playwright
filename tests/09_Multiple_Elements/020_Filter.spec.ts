import { test, expect, Locator } from '@playwright/test';

test('Basic verification of how to handle multiple elements ', async ({ page }) => {

    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");

    const links = page.locator('a.list-group-item');
    const forgotPass =  links.filter({ hasText : "Forgotten Password"});
    forgotPass.click();
    console.log(forgotPass.getAttribute("href"));
        
    const orderHistory = links.filter({ hasText: 'Order History' }); 
    
    await page.pause();

});