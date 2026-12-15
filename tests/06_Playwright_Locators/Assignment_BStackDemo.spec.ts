import {test, expect} from '@playwright/test';

test("BStack purchase flow", async({page}) => {
        await page.goto("https://bstackdemo.com/signin");
        
        await test.step('step 1 -  enter username', async()=>{
        await page.getByText("Username").click();
        await page.getByText("demouser", {exact: true}).click();
        });
        await test.step('step 2 - Enter password', async() =>{
        await page.getByText("Password").click();
        await page.getByText("testingisfun99", {exact: true}).click();
        });

        await test.step('Step 3 - Login to the application', async() =>{
        await page.getByRole('button', {name: 'Log in'}).click();
        });

        await test.step('Step 4 - Login to the application', async() =>{
        await page.getByText("Add to cart").first().click();
        }); 

        await test.step('Step 5 - Login to the application', async() =>{
        await page.getByText("Checkout").click();
        });

        await test.step('Step 6 - Fill in the details', async() => {
        await page.getByLabel('First Name').fill("Aravind");
        await page.getByLabel('Last Name').fill("S");
        await page.getByLabel('Address').fill("HN/123, ABC Street");    
        await page.getByLabel('State/Province').fill("Kerala");
        await page.getByLabel('Postal Code').fill("690507");
        });
        
        await test.step('Step 7 - Complete the order', async() =>{
        await page.getByRole('button', {name: 'Submit'}).click();
        });
        
        expect(page.locator("text=Your Order has been successfully placed.")).toBeVisible();
        await page.pause(); 

});