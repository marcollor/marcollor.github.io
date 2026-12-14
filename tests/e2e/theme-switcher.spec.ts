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
  await expect(theme.locator('option')).toHaveText(['Classic', 'Tinta', 'Bruma', 'Noche']);

  const backgrounds = {
    classic: 'rgb(250, 248, 245)',
    tinta: 'rgb(247, 248, 246)',
    bruma: 'rgb(244, 249, 247)',
    noche: 'rgb(17, 22, 38)',
  };
  for (const [id, background] of Object.entries(backgrounds)) {
    await theme.selectOption(id);
    await expect(html).toHaveAttribute('data-theme', id);
    await expect(page.locator('body')).toHaveCSS('background-color', background);
  }

  await page.getByRole('link', { name: 'Español', exact: true }).click();
  await expect(html).toHaveAttribute('data-theme', 'noche');
  const localizedTheme = page.getByRole('combobox', { name: 'Tema' });
  await expect(localizedTheme).toHaveValue('noche');
  await localizedTheme.selectOption('classic');
  await expect(html).toHaveAttribute('data-theme', 'classic');
});
