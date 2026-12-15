import {test,expect} from '@playwright/test'

test('Webtable with pagination', async({page}) => {
    await page.goto("https://app.thetestingacademy.com/playwright/tables/webtable");
    page.getByRole('button',{'name':'2'});
    const lucaRow = page.locator("employees-table tr").filter({hasText:"Luca Greco"});
    let role = lucaRow.locator("//td[3]"); 
    let email = lucaRow.locator("//td[4]");

    console.log('The role of Luca Greco is ${role} and the email id is ${email}');
    await page.pause();
});