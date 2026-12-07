import {test,expect} from '@playwright/test';

test('Verify the TTA works or not', async ({page}) => {
  await page.goto('https://sdet.live/');  
});