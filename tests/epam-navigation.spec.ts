import { expect, test } from '@playwright/test';

test('navigates from Services to Client Work on the EPAM website', async ({ page }, testInfo) => {
  // Open the EPAM homepage and document the page after navigation.
  await page.goto('https://www.epam.com/');
  await page.screenshot({ path: testInfo.outputPath('01-homepage.png'), fullPage: true });

  // Select Services from the header.
  const services = page.locator('header').getByRole('link', { name: 'Services', exact: true }).first();
  await expect(services).toBeVisible();
  await services.click();
  await page.screenshot({ path: testInfo.outputPath('02-services.png'), fullPage: true });

  // Follow the client work link and verify the destination content.
  const clientWorkLink = page.getByRole('link', { name: 'Explore Our Client Work', exact: true });
  await expect(clientWorkLink).toBeVisible();
  await clientWorkLink.click();
  await page.screenshot({ path: testInfo.outputPath('03-client-work-link.png'), fullPage: true });

  await expect(page.getByText('Client Work', { exact: false }).first()).toBeVisible();
  await page.screenshot({ path: testInfo.outputPath('04-client-work-visible.png'), fullPage: true });
});
