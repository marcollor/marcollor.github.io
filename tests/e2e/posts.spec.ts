import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';

// The first published post (drafts aren't listed), read from its markdown frontmatter
const postsDir = path.resolve('src/data/posts');
const published = fs
  .readdirSync(postsDir)
  .filter((f) => f.endsWith('.md') || f.endsWith('.mdx'))
  .map((f) => {
    const match = fs
      .readFileSync(path.join(postsDir, f), 'utf8')
      .match(/^---\r?\n([\s\S]*?)\r?\n---/);
    return (match ? yaml.load(match[1]) : {}) as { title?: string; draft?: boolean };
  })
  .filter((post) => post.title && !post.draft);
const firstPost = published[0];

test.describe('Posts', () => {
  // A portfolio without posts (or with every post a draft) is fine: nothing to test here
  test.skip(!firstPost, 'No published posts in src/data/posts');

  test('lists all posts', async ({ page }) => {
    await page.goto('/posts');
    await expect(page).toHaveTitle(/Posts/);

    // Verify the first post title is visible
    const postTitle = page.locator('h3', { hasText: firstPost.title });
    await expect(postTitle).toBeVisible();
  });

  test('can navigate to a single post', async ({ page }) => {
    await page.goto('/posts');

    // Click the first post link by its title
    await page.getByRole('heading', { name: firstPost.title }).first().click();

    // Should be on a post detail page with an article
    await expect(page.locator('article')).toBeVisible();
    await expect(page.locator('.prose')).toBeVisible();
  });

  test('post detail has breadcrumb navigation', async ({ page }) => {
    await page.goto('/posts');

    await page.locator('a[href^="/posts/"]').first().click();

    // Breadcrumb should have a link back to Posts
    const breadcrumb = page.locator('nav[aria-label="Breadcrumb"]');
    await expect(breadcrumb).toBeVisible();
    await expect(breadcrumb.locator('a[href="/posts"]')).toBeVisible();
  });
});
