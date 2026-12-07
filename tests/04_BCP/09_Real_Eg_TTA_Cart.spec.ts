import {test, expect} from '@playwright/test';

test('Full HD mode', async({browser})=>{
    
    const context = await browser.newContext({
        viewport: { width: 1920, height: 1080 },
        locale: 'en-US',
        timezoneId: 'America/New_York',
        geolocation: { longitude: 12.4924, latitude: 41.8902 },
        permissions: ['geolocation'],
});

    const page = await context.newPage();
    await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');
    await context.close();

});

test('Mobile mode', async({browser})=>{

    const iPhone = {
        viewport: { width: 375, height: 667 },
        userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X)',
        deviceScaleFactor: 2,
        isMobile: true,
        hasTouch: true,
    };
    
    const context = await browser.newContext(iPhone);
    const page = await context.newPage();
    await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');
    await context.close();

});

