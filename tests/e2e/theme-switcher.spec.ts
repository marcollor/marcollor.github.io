import { test, expect } from '@playwright/test';

test('defaults to light Enfoque with one color toggle and ignores old previews', async ({
  page,
}) => {
  await page.addInitScript(() => sessionStorage.setItem('portfolio-theme-preview', 'classic'));
  await page.goto('/?theme=classic');
  const html = page.locator('html');
  const mode = page.getByRole('button', { name: 'Dark mode', exact: true });
  await expect(html).toHaveAttribute('data-theme', 'enfoque');
  await expect(html).toHaveAttribute('data-color-mode', 'light');
  await expect(mode).toHaveCount(1);
  await expect(mode).toHaveAttribute('aria-pressed', 'false');
  await expect(page.getByRole('combobox')).toHaveCount(0);
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(245, 248, 250)');

  await mode.focus();
  await page.keyboard.press('Space');
  await expect(mode).toHaveAttribute('aria-pressed', 'true');
  await expect(html).toHaveAttribute('data-color-mode', 'dark');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(16, 25, 35)');
  await page.reload();
  await expect(mode).toHaveAttribute('aria-pressed', 'true');
  await page.getByRole('link', { name: 'Español', exact: true }).click();
  const localizedMode = page.getByRole('button', { name: 'Modo oscuro', exact: true });
  await expect(localizedMode).toHaveAttribute('aria-pressed', 'true');
  await localizedMode.click();
  await expect(localizedMode).toHaveAttribute('aria-pressed', 'false');
  await expect(html).toHaveAttribute('data-color-mode', 'light');
});

test('puts the mode button right of the language and exposes official and local results separately', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto('/');
  const mode = page.getByRole('button', { name: 'Dark mode', exact: true });
  const locale = page.getByRole('link', { name: 'Español', exact: true });
  await expect(mode).toBeVisible();
  expect((await mode.boundingBox())!.x).toBeGreaterThan((await locale.boundingBox())!.x);
  await expect(page.locator('.hero__proof')).toContainText('85.5% accuracy');
  await expect(page.getByRole('link', { name: 'Open CV (PDF)' })).toHaveAttribute(
    'href',
    '/curriculum.pdf',
  );
  await page.getByRole('link', { name: 'View projects' }).click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.locator('#projects')).toContainText('Local benchmark');
  await expect(page.locator('#projects')).toContainText('121.7 µs');
  await expect(page.getByRole('link', { name: 'Official certificate' })).toHaveAttribute(
    'href',
    'https://gdguam.es/cert/6af8a10b7639f93d6f5d47df',
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});
