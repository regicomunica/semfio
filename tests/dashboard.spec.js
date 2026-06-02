const { test, expect } = require('@playwright/test');

test.describe('Dashboard Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000/dashboard.html');
  });

  test('has correct title', async ({ page }) => {
    // Check if the title is correctly set as per actual HTML
    await expect(page).toHaveTitle(/Comunica SEM FIO - Dashboard/);
  });

  test('has main heading "Nexus Editorial"', async ({ page }) => {
    // The main heading is an h1 with text Nexus Editorial
    const heading = page.locator('h1', { hasText: 'Nexus Editorial' });
    await expect(heading).toBeVisible();
  });

  test('displays key dashboard metrics', async ({ page }) => {
    // Ensure key structural elements like specific metric headings are visible
    await expect(page.locator('h3', { hasText: 'News Collected' })).toBeVisible();
    await expect(page.locator('h3', { hasText: 'Scraper Errors' })).toBeVisible();
    await expect(page.locator('h3', { hasText: 'Auto-Published' })).toBeVisible();
  });
});
