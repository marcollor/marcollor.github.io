import { test, expect } from '@playwright/test';

test('keeps Classic and hides the theme selector even with an old preference', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('portfolio-theme', 'math'));
  for (const path of ['/?theme=math', '/projects']) {
    await page.goto(path);
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'classic');
    await expect(page.locator('[data-set-theme]')).toHaveCount(0);
    await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
  }
});
