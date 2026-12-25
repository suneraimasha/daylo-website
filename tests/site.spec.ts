import { test, expect } from '@playwright/test';
test('landing page, responsive layout, assets and links', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Your day, all in one place.' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Personal diary' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Money tracker' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
  const assets = ['/images/twilight.webp', '/images/daylo-screens.png', '/images/finance-preview.png'];
  for (const asset of assets) expect((await page.request.get(asset)).ok()).toBeTruthy();
  const apk = 'https://github.com/suneraimasha/daylo-website/releases/download/v2.1.2/Daylo-v2.1.2.apk';
  if (testInfo.project.name === 'mobile') {
    await page.getByRole('button', { name: 'Open menu' }).click();
    await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toBeVisible();
    await expect(page.locator('#mobile-nav a').last()).toHaveAttribute('href', apk);
    await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Features' }).click();
    await expect(page.getByRole('navigation', { name: 'Mobile navigation' })).toHaveCount(0);
  }
  for (const selector of ['.header-download', '.hero .primary-button', '#download .primary-button']) {
    await expect(page.locator(selector)).toHaveAttribute('href', apk);
  }
  await expect(page.getByText('Download coming soon')).toHaveCount(0);
  await expect(page.getByRole('link', { name: /Release notes and SHA-256/ })).toHaveAttribute('href', 'https://github.com/suneraimasha/daylo-website/releases/tag/v2.1.2');
  await expect(page.getByRole('link', { name: 'suneraimasha3@gmail.com' })).toHaveAttribute('href', 'mailto:suneraimasha3@gmail.com');
  expect(errors).toEqual([]);
});
test('privacy and terms routes return and navigate home', async ({ page }) => {
  for (const [route, title] of [['/privacy/', 'Privacy Policy'], ['/terms/', 'Terms of Use']]) {
    const response = await page.goto(route);
    expect(response?.ok()).toBeTruthy();
    await expect(page.getByRole('heading', { name: title })).toBeVisible();
    await expect(page.getByRole('link', { name: 'suneraimasha3@gmail.com' })).toHaveAttribute('href', 'mailto:suneraimasha3@gmail.com');
    await page.getByRole('link', { name: 'Back to Daylo' }).click();
    await expect(page.getByRole('heading', { name: 'Your day, all in one place.' })).toBeVisible();
  }
});
