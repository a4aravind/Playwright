import {test,expect} from '@playwright/test';

test('VWO login test', async({page})=>{
    await page.goto('https://app.wingify.com/#/login');
    
    let usernameInput = page.locator('#login-username');
    await usernameInput.fill("abc@gmail.com");

    let passwordInput = page.locator('#login-password');
    await passwordInput.fill("123");

    let signInButton = page.locator('#js-login-btn');
    await signInButton.click();

    await page.waitForTimeout(5000);
    
    let errorMessage = await page.locator('#js-notification-box-msg').innerText();
    console.log(errorMessage);
    expect(errorMessage).toContain("Your email, password, IP address or location did not match");
});