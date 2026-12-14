import { test, expect } from '@playwright/test';

test('starts with Classic, offers only the three previews, and preserves a choice across languages', async ({
  page,
}) => {
  await page.addInitScript(() => localStorage.setItem('portfolio-theme', 'math'));
  await page.goto('/?theme=math');
  const html = page.locator('html');
  const theme = page.getByRole('combobox', { name: 'Theme' });
  await expect(html).toHaveAttribute('data-theme', 'classic');
  await expect(theme).toHaveValue('classic');
  await expect(theme.locator('option')).toHaveText([
    'Classic',
    'Tinta',
    'Bruma',
    'Noche',
    'Enfoque',
  ]);

  const backgrounds = {
    classic: 'rgb(250, 248, 245)',
    tinta: 'rgb(247, 248, 246)',
    bruma: 'rgb(244, 249, 247)',
    noche: 'rgb(17, 22, 38)',
    enfoque: 'rgb(245, 248, 250)',
  };
  for (const [id, background] of Object.entries(backgrounds)) {
    await theme.selectOption(id);
    await expect(html).toHaveAttribute('data-theme', id);
    await expect(page.locator('body')).toHaveCSS('background-color', background);
  }

  await theme.selectOption('noche');
  await page.getByRole('link', { name: 'Español', exact: true }).click();
  await expect(html).toHaveAttribute('data-theme', 'noche');
  const localizedTheme = page.getByRole('combobox', { name: 'Tema' });
  await expect(localizedTheme).toHaveValue('noche');
  await localizedTheme.selectOption('classic');
  await expect(html).toHaveAttribute('data-theme', 'classic');
});

test('Enfoque shows actionable proof in both languages and keeps Classic unchanged', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto('/');
  const proof = page.locator('.hero__proof');
  await expect(proof).toBeHidden();
  await page.getByRole('combobox', { name: 'Theme' }).selectOption('enfoque');
  await expect(proof).toBeVisible();
  await expect(proof.getByRole('heading', { name: 'TemporalCNN' })).toBeVisible();
  await expect(proof.getByRole('link', { name: 'View code and evaluation' })).toHaveAttribute(
    'href',
    'https://github.com/marcollor/ml-contest-2026',
  );
  await expect(page.getByRole('link', { name: 'Open CV (PDF)' })).toHaveAttribute(
    'href',
    '/curriculum.pdf',
  );
  await page.getByRole('link', { name: 'View projects' }).click();
  await expect(page).toHaveURL(/#projects$/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  await page.getByRole('link', { name: 'Español', exact: true }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'enfoque');
  await expect(page.getByRole('link', { name: 'Ver código y evaluación' })).toBeVisible();
});
