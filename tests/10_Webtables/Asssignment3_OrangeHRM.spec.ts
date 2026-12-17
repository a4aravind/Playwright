import {test, expect as baseExpect} from '@playwright/test'

const expect = baseExpect.configure({ timeout: 30000 });

test('OrangeHRM Automation', async({page}) => {
    test.setTimeout(50_000);
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    await page.getByPlaceholder('Username').fill("Admin");
    await page.getByPlaceholder('Password').fill("admin123");
    await page.getByRole("button", { name: "Login" }).click();
    

    await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
    
    await page.getByText("PIM").click();
    
    await expect(page.getByRole("heading", {name:"PIM"})).toBeVisible();
    
    await page.getByRole("button", {name: "Add"}).click();
    
    await expect(page.getByRole("heading", {name:"Add Employee"})).toBeVisible();


    await page.getByRole('textbox',{name: "First Name"}).fill("Aravind");
    //await page.getByRole('textbox', { name: 'Middle Name' }).fill("S");
    await page.getByRole('textbox', { name: 'Last Name' }).fill("Pillai");
    await page.getByRole('button', { name: 'Save' }).click();
    //await page.waitForTimeout(15000);

    await expect(page.getByRole("heading", {name: "Aravind Pillai"})).toBeVisible();
    await page.getByRole('link', { name: 'Admin' }).click();
    await page.getByRole('link', { name: 'PIM' }).click();
    await page.waitForTimeout(5000);
    
    //By searching in the box
    //await page.getByPlaceholder('Type for hints...').first().fill("Aravind S Pillai");
    //await page.getByRole('button',{name: 'Search'}).click();
    // By searching across all the pages


    let row;
    

    while(true){
        row = page.locator('div.oxd-table-row--clickable').filter({hasText:'Aravind'});
        if(await row.count()){
            console.log("Found");
            await row.locator("i.oxd-checkbox-input-icon").first().check();
            await row.locator('button:has(.bi-trash)').first().click();
            await page.getByRole('button', { name: 'Yes, Delete' }).click();
            break;
        }
        const nextpageHRM = page.locator('button.oxd-pagination-page-item--previous-next').filter({has: page.locator('i.bi-chevron-right')});
        if (!await nextpageHRM.isVisible()) {
            throw new Error("Row not found!");
        }
        await nextpageHRM.click();  
        await page.waitForTimeout(5000);
    }

    // row = page.locator('div.oxd-table-row--clickable').filter({hasText:'Aravind'});    
    // await row.locator("i.oxd-checkbox-input-icon").first().check();
    // await page.waitForTimeout(5000);
    // await row.locator('button:has(.bi-trash)').click();
    // await page.waitForTimeout(5000);
    // await page.getByRole('button', { name: 'Yes, Delete' }).click();
});