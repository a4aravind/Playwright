import {test,expect} from '@playwright/test';

test('Student Login', async({page}) => {
    await page.goto('https://app.thetestingacademy.com/playwright/multiple_element_filter');


    let emailInput = page.locator('#email');
    await emailInput.fill("teststudent@hotmail.com");

    let passwordInput = page.locator('#password');
    await passwordInput.fill("password");

    let loginButton = page.locator('button[data-testid="login-button"]');
    await loginButton.click();  
});