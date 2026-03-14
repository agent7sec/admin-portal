import { test, expect } from '@playwright/test';

test('should display the admin page', async ({ page }) => {
  // Listen for any console error
  page.on('console', msg => {
    if (msg.type() === 'error') {
      console.log(`Error text: "${msg.text()}"`);
    }
  });

  await page.goto('http://localhost:5173');

  // Check if the page is blank
  const pageContent = await page.content();
  const bodyContent = await page.evaluate(() => document.body.innerHTML);
  
  console.log('Page content length:', pageContent.length);
  console.log('Body content length:', bodyContent.length);

  // You can add more specific assertions here
  // For example, check for a specific element that should be on the page
  const title = await page.title();
  expect(title).toBe('admin-portal');
});
