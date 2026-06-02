const { test, expect } = require('@playwright/test');

test.describe('Home Page', () => {
  test('should load the home page and have correct metadata', async ({ page }) => {
    await page.goto('/');

    // Test basic meta elements
    await expect(page).toHaveTitle('Comunica SEM FIO - Home Page Final');
    const html = page.locator('html');
    await expect(html).toHaveAttribute('lang', 'pt-br');
  });

  test('should contain main header and navigation', async ({ page }) => {
    await page.goto('/');

    // Test top nav
    const headerTitle = page.locator('header span:has-text("Comunica SEM FIO")');
    await expect(headerTitle).toBeVisible();

    // Test top nav links
    const topNav = page.locator('header nav');
    await expect(topNav.locator('a', { hasText: 'Política' })).toBeVisible();
    await expect(topNav.locator('a', { hasText: 'Tecnologia' })).toBeVisible();
    await expect(topNav.locator('a', { hasText: 'Saúde' })).toBeVisible();
  });

  test('should render the main featured news article', async ({ page }) => {
    await page.goto('/');

    // Test main headline
    const mainHeading = page.locator('h1', { hasText: 'Reformas Estruturais: O Futuro da Economia Brasileira em Debate no Congresso' });
    await expect(mainHeading).toBeVisible();

    // Test category badge
    const badge = page.locator('span:has-text("Política Nacional")');
    await expect(badge).toBeVisible();
  });

  test('should render the sidebar editoriais', async ({ page }) => {
    await page.goto('/');

    // Test sidebar
    const sidebar = page.locator('aside');
    await expect(sidebar.locator('h2', { hasText: 'Editoriais' })).toBeVisible();
    await expect(sidebar.locator('a', { hasText: 'Início' })).toBeVisible();
  });
});
