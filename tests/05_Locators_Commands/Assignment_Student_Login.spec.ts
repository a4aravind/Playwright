import {test,expect} from '@playwright/test';

test('Student Login', async({page}) => {
    await page.goto('https://app.thetestingacademy.com/playwright/multiple_element_filter');

    const email = process.env.STUDENT_LOGIN_EMAIL;
    const password = process.env.STUDENT_LOGIN_PASSWORD;
    if (!email || !password) {
        throw new Error('STUDENT_LOGIN_EMAIL and STUDENT_LOGIN_PASSWORD must be set in tests/.env');
    }

    let emailInput = page.locator('#email');
    await emailInput.fill(email);

    let passwordInput = page.locator('#password');
    await passwordInput.fill(password);

    let loginButton = page.locator('button[data-testid="login-button"]');
    await loginButton.click();  
});