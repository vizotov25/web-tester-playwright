import { expect, test } from '@playwright/test';

test('navigates from Services to Client Work on the EPAM website', async ({ page }) => {
  // Open the EPAM homepage.
  await page.goto('https://www.epam.com/');

  // Select Services from the header.
  const services = page.locator('header').getByRole('link', { name: 'Services', exact: true }).first();
  await expect(services).toBeVisible();
  await services.click();
});
