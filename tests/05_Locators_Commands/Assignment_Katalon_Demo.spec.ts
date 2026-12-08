import {test, expect} from '@playwright/test';

test('Katalon Login', async({page}) => {
    await page.goto('https://katalon-demo-cura.herokuapp.com/');

    let makeAppointmentButton = page.locator('#btn-make-appointment');
    await makeAppointmentButton.click();

    let usernameInput = page.locator('//input[@placeholder="Username"]').last();
    await usernameInput.fill("John Doe");

    let passwordInput = page.locator('//input[@placeholder="Password"]').last();
    await passwordInput.fill("ThisIsNotAPassword");

    let loginButton = page.locator('//button[@id="btn-login"]');
    await loginButton.click();

    let titleMessage = await page.locator('//h2[text()="Make Appointment"]').innerText();
    expect(titleMessage).toContain("Make Appointment");
});
