import { test, expect } from '@playwright/test';

test('Verify Page Title', async ({ page }) => {
  
  await page.goto('https://www.geeksforgeeks.org/');

  let title:string = await page.title();
   console.log("Page Title: ",title);

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle("GeeksforGeeks | Your All-in-One Learning Portal");
});

