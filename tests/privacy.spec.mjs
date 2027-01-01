import { test, expect } from '@playwright/test';

test('documentation and showcase load without external requests or cookies', async ({
  page,
  context,
}) => {
  const external = [];
  page.on('request', (request) => {
    const url = new URL(request.url());
    if (!['127.0.0.1'].includes(url.hostname) && !['data:', 'blob:'].includes(url.protocol))
      external.push(request.url());
  });
  for (const path of ['', 'privacy/', 'ui-shell/', 'technical/', 'showcase/']) {
    await page.goto(path, { waitUntil: 'networkidle' });
  }
  expect(external).toEqual([]);
  expect(await context.cookies()).toEqual([]);
});

test('external links and links opening a new tab use the accessible indicator', async ({
  page,
}) => {
  for (const path of [
    '',
    'overview/',
    'installation/',
    'colors/',
    'typography/',
    'brand/',
    'accessibility/',
    'components/',
    'technical/',
    'layouts/',
    'ui-shell/',
    'presentations/',
    'privacy/',
    'licensing/',
    'roadmap/',
  ]) {
    await page.goto(path);
    const errors = await page.locator('a[href]').evaluateAll((links) =>
      links.flatMap((link) => {
        const url = new URL(link.href);
        if (url.origin === 'https://rizzello.dev') {
          return link.target === '_blank' || link.querySelector('.viane-new-tab-label')
            ? [link.outerHTML]
            : [];
        }
        const external =
          ['http:', 'https:'].includes(url.protocol) &&
          url.origin !== location.origin &&
          url.origin !== 'https://viane.rizzello.dev' &&
          url.origin !== 'https://rizzello.dev';
        if (!external && link.target !== '_blank') return [];
        if (
          link.target !== '_blank' ||
          !link.relList.contains('noopener') ||
          !link.relList.contains('noreferrer') ||
          ![...link.querySelectorAll('span[aria-hidden="true"]')].some((item) =>
            item.textContent.includes('↗'),
          ) ||
          !link.querySelector('.viane-new-tab-label')?.textContent.includes('opens in a new tab')
        )
          return [link.outerHTML];
        return [];
      }),
    );
    expect(errors, path).toEqual([]);
  }
  await page.goto('showcase/#/9');
  const slideLink = page.getByRole('link', { name: 'rizzello.dev' });
  await expect(slideLink).not.toHaveAttribute('target', '_blank');
  await page.goto('brand/');
  const brandLink = page.locator('.viane-brand a[href="https://rizzello.dev"]');
  await expect(brandLink).toBeVisible();
  await expect(brandLink).not.toHaveAttribute('target', '_blank');
  await expect(brandLink.locator('.viane-new-tab-label')).toHaveCount(0);
});

test('project footer links are accessible and respect the base path', async ({ page }) => {
  await page.goto('privacy/');
  const footer = page.getByRole('navigation', { name: 'Project information' });
  for (const name of ['Privacy', 'Accessibility', 'Licenses']) {
    const link = footer.getByRole('link', { name });
    await expect(link).toBeVisible();
    const response = await page.request.get(await link.getAttribute('href'));
    expect(response.ok()).toBeTruthy();
    await expect(link).not.toHaveAttribute('target', '_blank');
  }
  const github = footer.getByRole('link', { name: 'GitHub (opens in a new tab)' });
  await expect(github).toHaveAttribute('target', '_blank');
  await expect(github).toHaveAttribute('rel', 'noopener noreferrer');
  await expect(github.locator('[aria-hidden="true"]')).toHaveText('↗\uFE0E');
  await expect(github.locator('.viane-new-tab-label')).toHaveCSS('position', 'absolute');
  for (const link of await page.locator('main a[target="_blank"]').all()) {
    await expect(link.locator('[aria-hidden="true"]')).toHaveText('↗\uFE0E');
    await expect(link.locator('.viane-new-tab-label')).toContainText('opens in a new tab');
    await expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  }
});
