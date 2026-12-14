import { test, expect } from '@playwright/test';

test('defaults to English and switches the whole portfolio without changing sections', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await page.getByRole('link', { name: 'Projects', exact: true }).click();
  await page.getByRole('link', { name: 'Español', exact: true }).click();
  await expect(page).toHaveURL(/\/es\/projects\/?$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.getByRole('heading', { name: 'API REST de biblioteca' })).toBeVisible();
  await page.getByRole('link', { name: 'Inicio', exact: true }).last().click();
  await expect(page).toHaveURL(/\/es\/$/);
  await expect(page.locator('#about')).toContainText('Me interesan los sistemas informáticos');
  await expect(page.locator('#education')).toContainText(
    'Doble Grado en Matemáticas e Ingeniería Informática',
  );
  await expect(page.getByRole('link', { name: 'Currículum' })).toHaveAttribute(
    'href',
    '/curriculum.pdf',
  );
  await page.getByRole('link', { name: 'English', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
});

test('exposes the language and profile links on a narrow phone with the menu closed', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Toggle navigation menu' })).toHaveAttribute(
    'aria-expanded',
    'false',
  );
  await expect(page.getByRole('link', { name: 'Español', exact: true })).toBeVisible();
  await page.getByRole('link', { name: 'Español', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.getByRole('link', { name: 'English', exact: true })).toBeVisible();
  await expect(page.getByRole('list', { name: 'Enlaces de perfil' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});
