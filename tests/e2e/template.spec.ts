import { test, expect } from '@playwright/test';

test('深层链接、主题恢复和 404 返回', async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem('app-theme', 'dark'));
  await page.goto('buttons');
  await expect(page.locator('html')).toHaveClass(/dark/);
  await expect(page).toHaveTitle(/^Buttons/);
  await page.getByRole('button', { name: '+1' }).click();
  await expect(page.locator('output')).toHaveText('1');
  await page.goto('unknown');
  await expect(page.getByRole('heading')).toContainText('Page not found');
  await page.getByText('Back to home').click();
  await expect(page).toHaveTitle(/^Home/);
});

// 主动挂起目标 chunk，避免依赖网络速度或人为延时。
test('异步页面就绪前显示加载提示', async ({ page }) => {
  let release!: () => void;
  const pending = new Promise<void>(resolve => {
    release = resolve;
  });
  await page.route('**/js/typography-*.js', async route => {
    await pending;
    await route.continue();
  });
  await page.goto('./');
  await page.getByRole('link', { name: 'Typography' }).click();
  try {
    await expect(page.getByText('Loading', { exact: true })).toBeVisible();
  } finally {
    release();
  }
  await expect(page.getByRole('slider')).toBeVisible();
  await expect(page.getByText('Loading', { exact: true })).toHaveCount(0);
});
test('资源失败时可手动重新加载', async ({ page }) => {
  await page.route('**/js/colors-*.js', route => route.abort(), { times: 1 });
  await page.goto('colors');
  await expect(page.getByRole('alert')).toBeVisible();
  await page.getByRole('button', { name: 'Reload' }).click();
  await expect(page.getByRole('heading', { name: 'Colors' })).toBeVisible();
});
test('语言持久化与窄屏导航', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 760 });
  await page.goto('./');
  await page.getByRole('button', { name: '简体中文' }).click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'zh-CN');
  await page.reload();
  await expect(page.getByRole('link', { name: '配色' })).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(360);
});

test('系统主题及跨标签页修改同步到深层页面', async ({ page, context }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('typography');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  const other = await context.newPage();
  await other.goto('./');
  await other.evaluate(() => localStorage.setItem('app-theme', 'light'));
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await other.close();
});

test('首页渐变可用，字体来自当前站点', async ({ page }) => {
  const external: string[] = [];
  page.on('request', request => {
    if (
      request.resourceType() === 'font' &&
      new URL(request.url()).origin !== new URL(page.url()).origin
    )
      external.push(request.url());
  });
  await page.goto('./');
  await expect(page.locator('[class*="radial-gradient"]').first()).toHaveCSS(
    'background-image',
    /radial-gradient/,
  );
  await page.evaluate(() => document.fonts.ready);
  expect(external).toEqual([]);
});
