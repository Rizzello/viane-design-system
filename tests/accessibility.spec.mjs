import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
test.beforeEach(async ({ page }) => {
  await page.route('**/*', (route) => {
    const url = new URL(route.request().url());
    return url.hostname === '127.0.0.1' || url.protocol === 'data:' || url.protocol === 'blob:'
      ? route.continue()
      : route.abort();
  });
});
const routes = [
  '',
  'overview/',
  'colors/',
  'typography/',
  'brand/',
  'components/',
  'technical/',
  'layouts/',
  'ui-shell/',
  'presentations/',
  'installation/',
  'accessibility/',
  'privacy/',
  'licensing/',
  'roadmap/',
];
for (const scheme of ['light', 'dark']) {
  for (const path of routes)
    test(`${scheme}: ${path || 'home'} — WCAG automated checks`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
      await page.goto(path);
      await page.evaluate((s) => {
        document.documentElement.dataset.theme = s;
      }, scheme);
      await page.evaluate(() => document.fonts.ready);
      if (path === 'technical/')
        await page.locator('[data-diagram-render] svg').waitFor({ timeout: 15000 });
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(
        results.violations.map((v) => ({
          id: v.id,
          help: v.help,
          nodes: v.nodes.map((n) => n.target),
        })),
      ).toEqual([]);
    });
}
test('mobile reflow at 320px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  for (const path of routes) {
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      321,
    );
  }
});
test('documentation remains within the viewport with increased text spacing', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  for (const path of [
    'overview/',
    'brand/',
    'components/',
    'technical/',
    'layouts/',
    'ui-shell/',
  ]) {
    await page.goto(path);
    await page.addStyleTag({
      content:
        '* { line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important; } p { margin-bottom: 2em !important; }',
    });
    await page.evaluate(() => document.fonts.ready);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      path,
    ).toBeLessThanOrEqual(321);
  }
});
test('brand glyph keyboard selection updates preview and grid scale', async ({ page }) => {
  await page.goto('brand/');
  const glyph = page.getByRole('button', { name: 'Glider' }).first();
  await glyph.focus();
  await page.keyboard.press('Enter');
  await expect(glyph).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('output').first()).toHaveText('Glider');
  const rect = page.locator('[data-playground] .viane-brand-mark rect').first();
  await expect(page.locator('[data-playground] .viane-brand-mark rect')).toHaveCount(5);
  await expect(rect).toHaveAttribute('width', '20');
  await expect(rect).toHaveAttribute('x', '40');
  await expect(rect).toHaveAttribute('y', '20');
});
test('component demos use inert actions and example content', async ({ page }) => {
  await page.goto('components/');
  const before = page.url();
  for (const name of ['Primary button example', 'Secondary button example']) {
    const button = page.getByRole('button', { name });
    await expect(button).toBeVisible();
    await button.click();
    await expect(page).toHaveURL(before);
  }
  await expect(page.getByRole('button', { name: 'Disabled button example' })).toBeDisabled();
  await page.goto('layouts/');
  await expect(page.getByRole('heading', { name: 'Example article title' }).first()).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Example project title' }).first()).toBeVisible();
});
test('UI shell theme follows light mode and remains scoped to its preview', async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem('starlight-theme', 'light');
    localStorage.setItem('viane-theme', 'dark');
    localStorage.removeItem('viane-ui-shell-theme');
  });
  await page.goto('ui-shell/');
  const root = page.locator('html');
  const shell = page.locator('#shell-preview');
  const select = page.locator('#shell-preview select[data-viane-theme]');
  await expect(root).toHaveAttribute('data-theme', 'light');
  await expect(select).toHaveValue('light');
  await expect(shell).toHaveCSS('background-color', 'rgb(250, 249, 246)');
  await select.selectOption('dark');
  await expect(shell).toHaveAttribute('data-theme', 'dark');
  await expect(shell).toHaveCSS('background-color', 'rgb(30, 34, 37)');
  await expect(root).toHaveAttribute('data-theme', 'light');
});
test('shell example skip link targets the example without nesting main landmarks', async ({
  page,
}) => {
  await page.goto('ui-shell/');
  const skip = page.getByRole('link', { name: 'Skip to example content' });
  await skip.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#shell-main')).toBeFocused();
  await expect(page.locator('main main')).toHaveCount(0);
});
test('glider: reduced motion does not animate', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('brand/');
  await page.getByRole('button', { name: 'Animate the Game of Life logo' }).click();
  await expect(page.locator('.viane-life-overlay rect')).toHaveCount(0);
});
test('forced colors keeps the glider visible and shows the selected mark', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active', reducedMotion: 'no-preference' });
  await page.goto('brand/');
  const mark = page.getByRole('button', { name: 'Animate the Game of Life logo' });
  await mark.click();
  await expect(mark.locator('svg')).toBeVisible();
  await expect(page.locator('.viane-life-overlay rect')).toHaveCount(0);
  const selected = page.getByRole('button', { name: 'Mosaic' }).first();
  await expect(selected).toHaveAttribute('aria-pressed', 'true');
  await expect(selected).toHaveCSS('outline-style', 'solid');
});

test('component documentation renders its Markdown table', async ({ page }) => {
  await page.goto('components/');
  await expect(page.locator('table').filter({ hasText: 'Renders an anchor' })).toBeVisible();
  await expect(page.locator('main')).not.toContainText('| Component | Props');
});
test('glider: click completes and restores mark', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('brand/');
  await page.getByRole('button', { name: 'Animate the Game of Life logo' }).click();
  await expect(page.locator('.viane-life-overlay rect')).not.toHaveCount(0);
  await expect(page.locator('.viane-life-overlay rect')).toHaveCount(0, { timeout: 3000 });
});
test('slide showcase loads, keyboard advances, all layouts render', async ({ page }) => {
  await page.goto('showcase/');
  await expect(page.locator('.viane-slide').first()).toBeVisible({ timeout: 15000 });
  await expect(page.getByRole('heading', { name: 'Design for clarity.' }).first()).toBeVisible();
  await expect(page.locator('.viane-slide-footer-text').first()).toContainText('01 / 09');
  await page.keyboard.press('ArrowRight');
  await expect(page.getByRole('heading', { name: 'Software engineering' }).first()).toBeVisible();
  const slide = page
    .locator('.viane-slide')
    .filter({ has: page.getByRole('heading', { name: 'Software engineering' }) });
  await expect(slide.locator('.viane-slide-footer-text')).toContainText('02 / 09');
  await expect(page).toHaveURL(/#\/2/);
  for (let n = 1; n <= 9; n++) {
    await page.goto('showcase/#/' + n);
    const card = page.locator('.viane-slide').nth(n - 1);
    await expect(card.locator('.viane-slide-footer-text')).toContainText(
      String(n).padStart(2, '0') + ' / 09',
    );
    expect(await card.evaluate((e) => [e.offsetWidth, e.offsetHeight])).toEqual([960, 540]);
  }
});
test('standalone slide controls have no nested interactive elements and expose menu state', async ({
  page,
}) => {
  await page.goto('showcase/');
  await expect(page.getByRole('heading', { name: 'Design for clarity.' }).first()).toBeVisible();
  const results = await new AxeBuilder({ page }).withRules(['nested-interactive']).analyze();
  expect(results.violations).toEqual([]);
  const menu = page.getByRole('button', { name: 'More Options' });
  await menu.focus();
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await page.keyboard.press('Enter');
  await expect(menu).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Escape');
  await expect(menu).toHaveAttribute('aria-expanded', 'false');
  await expect(menu).toBeFocused();
});
for (const scheme of ['light', 'dark']) {
  test(`standalone showcase: ${scheme} automated accessibility checks`, async ({ page }) => {
    await page.emulateMedia({ colorScheme: scheme });
    await page.goto('showcase/');
    await expect(page.getByRole('heading', { name: 'Design for clarity.' }).first()).toBeVisible();
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(
      results.violations.map(({ id, nodes }) => ({ id, targets: nodes.map((n) => n.target) })),
    ).toEqual([]);
  });
}
test('slide diagram follows theme and stays inside the content area', async ({ page }) => {
  await page.setViewportSize({ width: 960, height: 540 });
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('showcase/#/6');
  const svg = page.locator('.viane-slide--diagram .mermaid svg');
  await svg.waitFor();
  const node = svg.locator('.node rect').first();
  await expect(node).toHaveCSS('fill', 'rgb(40, 45, 49)');
  await page.emulateMedia({ colorScheme: 'light' });
  await expect(node).toHaveCSS('fill', 'rgb(255, 255, 255)');
  const box = await svg.boundingBox();
  expect(box.x).toBeGreaterThanOrEqual(56);
  expect(box.x + box.width).toBeLessThanOrEqual(904);
  expect(box.y + box.height).toBeLessThan(484);
});
