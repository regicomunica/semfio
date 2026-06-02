import { test, expect } from '@playwright/test';

test.describe('Dashboard Page', () => {
  test.beforeEach(async ({ page }) => {
    // The baseURL is configured in playwright.config.js to be http://localhost:3000
    await page.goto('/dashboard.html');
  });

  test('should have the correct title', async ({ page }) => {
    // Verify the document title
    await expect(page).toHaveTitle('Comunica SEM FIO - Dashboard');
  });

  test('should display the main structural elements', async ({ page }) => {
    // Verify side navigation exists
    const aside = page.locator('aside');
    await expect(aside).toBeVisible();

    // Verify top navigation exists
    const header = page.locator('header');
    await expect(header).toBeVisible();

    // Verify main content area exists
    const main = page.locator('main');
    await expect(main).toBeVisible();

    // Verify footer exists
    const footer = page.locator('footer');
    await expect(footer).toBeVisible();
  });
});
