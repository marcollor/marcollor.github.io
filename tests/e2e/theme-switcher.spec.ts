import { test, expect } from '@playwright/test';
import { DEFAULT_THEME, THEMES } from '../../src/utils/constants';

// Two themes other than the default, whichever the portfolio offers
const [themeA, themeB] = THEMES.map((t) => t.id).filter((id) => id !== DEFAULT_THEME);

test.describe('Theme Switcher', () => {
  test('starts with the default theme', async ({ page }) => {
    await page.goto('/');
    const theme = await page.locator('html').getAttribute('data-theme');
    expect(theme).toBe(DEFAULT_THEME);
  });

  test('clicking a theme changes it', async ({ page }) => {
    await page.goto('/');

    await page.click(`[data-set-theme="${themeA}"]`);

    const theme = await page.locator('html').getAttribute('data-theme');
    expect(theme).toBe(themeA);
  });

  test('theme persists after page reload', async ({ page }) => {
    await page.goto('/');

    await page.click(`[data-set-theme="${themeB}"]`);
    expect(await page.locator('html').getAttribute('data-theme')).toBe(themeB);

    // Reload the page
    await page.reload();

    // The theme should still be the one picked
    expect(await page.locator('html').getAttribute('data-theme')).toBe(themeB);
  });

  test('query param overrides stored theme', async ({ page }) => {
    // First set a theme via the UI
    await page.goto('/');
    await page.click(`[data-set-theme="${themeB}"]`);

    // Now navigate with a query param
    await page.goto(`/?theme=${themeA}`);
    expect(await page.locator('html').getAttribute('data-theme')).toBe(themeA);
  });

  test('switching themes does not break layout', async ({ page }) => {
    await page.goto('/');

    // Verify hero is visible with the default theme
    const heroName = page.locator('.hero__name').first();
    await expect(heroName).toBeVisible();

    await page.click(`[data-set-theme="${themeA}"]`);
    await expect(heroName).toBeVisible();

    await page.click(`[data-set-theme="${themeB}"]`);
    await expect(heroName).toBeVisible();

    // All sections should still be visible
    await expect(page.locator('#about')).toBeVisible();
    await expect(page.locator('#experience')).toBeVisible();
  });
});
