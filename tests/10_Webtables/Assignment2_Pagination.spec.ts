import {test,expect} from '@playwright/test'

test('Webtable with pagination', async({page}) => {
    await page.goto("https://app.thetestingacademy.com/playwright/tables/webtable");
    
    const lucaRow = page.locator("employees-table tr").filter({hasText:"Luca Greco"});
    
    let role = lucaRow.locator("//td[3]"); 
    let email = lucaRow.locator("//td[4]");
    
    let row;

    while (true) {
        row = page.locator('#employees-tbody tr').filter({hasText:'Luca Greco'});

        if (await row.count()) {
            break;
        }

        const next = page.getByTestId('next-page');
        if (await next.isDisabled()) {
            throw new Error("Row not found!");
        }
        await next.click();
    }
    console.log('The role of Luca Greco is ${role} and the email id is ${email}');
    await page.pause();
});