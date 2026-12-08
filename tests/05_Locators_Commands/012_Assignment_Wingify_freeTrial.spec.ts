import {test, expect} from '@playwright/test';

test('Login VWO Free Trial', async({page}) =>{
    await page.goto('https://wingify.com/free-trial/');

    let userInput = page.locator('#free-trial-step1-email');
    await userInput.fill("abc@gmail.com");
    let checkBoxCommunication = page.locator('#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox');
    await checkBoxCommunication.check();
    let checkBoxTerms = page.locator('#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox');
    await checkBoxTerms.check();
    //let startFreeTrialButton = page.locator('//*[@id="free-trial-step1"]/div[4]/button');
    let startFreeTrialButton = page.locator('//button[@data-qa="page-su-submit"]').first();
    await startFreeTrialButton.click();

    let errorMessage = await page.locator('//*[@id="free-trial-step1"]/div[1]/div').innerText();
    //let  errorMessage = await page.locator("//div[text()='gmail.com doesn\'t look like a business domain. Please use your business email.']").innerText();
    expect(errorMessage).toContain("gmail.com doesn't look like a business domain. Please use your business email.");
});