import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';
import { NAV_LINKS, SITE_TITLE } from '../../src/utils/constants';

// Read profile data from YAML
const profilePath = path.resolve('src/data/profile.yaml');
const profileData = yaml.load(fs.readFileSync(profilePath, 'utf8')) as any[];
const profile = profileData[0]; // Profile is an array with one entry

test.describe('Homepage', () => {
  test('loads successfully and shows the hero section', async ({ page }) => {
    await page.goto('/');
    // The tab's title comes from SITE_TITLE (src/utils/constants.ts), not from profile.yaml
    await expect(page).toHaveTitle(SITE_TITLE);

    // Hero section is visible
    const name = page.locator('h1');
    await expect(name).toContainText(profile.name);
  });

  test('shows real education and team project, without template sections', async ({ page }) => {
    await page.goto('/');

    // Verify key sections exist
    await expect(page.locator('#about')).toBeVisible();
    await expect(page.locator('#education')).toBeVisible();
    await expect(page.locator('#projects')).toBeVisible();
    await expect(page.locator('#education')).toContainText('Universidad Autónoma de Madrid');
    await expect(page.locator('#projects')).toContainText('TemporalCNN');
    await expect(page.locator('#projects')).toContainText('Library REST API');
    for (const section of ['experience', 'volunteering', 'posts']) {
      await expect(page.locator('#' + section)).toHaveCount(0);
    }
    await expect(
      page.locator(
        'a[href^="mailto:"], a[href*="linkedin.com/in/"], .hero__avatar, .hero__location',
      ),
    ).toHaveCount(0);
  });

  test('shows all profile links in the header without opening the mobile menu', async ({
    page,
    request,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto('/');
    const shortcuts = page.getByRole('list', { name: 'Profile links' });
    const resume = shortcuts.getByRole('link', { name: 'Currículum', exact: true });
    const linkedin = shortcuts.getByRole('link', { name: 'LinkedIn', exact: true });
    const github = shortcuts.getByRole('link', { name: 'GitHub', exact: true });
    await expect(resume).toBeVisible();
    await expect(linkedin).toBeVisible();
    await expect(github).toBeVisible();
    await expect(resume).toHaveAttribute('href', '/curriculum.pdf');
    await expect(linkedin).toHaveAttribute('href', 'https://linkedin.com/in/marcollor');
    await expect(github).toHaveAttribute('href', 'https://github.com/marcollor');
    const pdf = await request.get('/curriculum.pdf');
    expect(pdf.ok()).toBe(true);
    expect((await pdf.body()).subarray(0, 5).toString()).toBe('%PDF-');
  });

  test('navigation links work', async ({ page }) => {
    // The first link of the navbar that leaves the home page, whatever NAV_LINKS has
    const link = NAV_LINKS.find((l) => l.href !== '/');
    test.skip(!link, 'The navbar only links to the home page');

    await page.goto('/');
    await page.click(`nav a[href="${link!.href}"]`);
    await expect(page).toHaveURL(new RegExp(`${link!.href}/?$`));
  });
});
