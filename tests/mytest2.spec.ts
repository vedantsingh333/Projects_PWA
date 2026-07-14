import { test, expect } from '@playwright/test';

test('Verify Page URL', async ({ page }) => {
  
  await page.goto('https://www.geeksforgeeks.org/');

  let page_url:string = await page.url();
   console.log("Page URL: ",page_url);

  // Expect a title "to contain" a substring.
  await expect(page).toHaveURL(/geeksforgeeks/);
});

