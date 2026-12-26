import { test, expect } from '@playwright/test';
import { latestApi, latestPage, officialRelease } from '../app/release';

const fixture = (tag: string) => ({
  tag_name: tag, draft: false, prerelease: false,
  assets: [{ name: 'apk-sha256.txt' }, {
    name: 'Daylo-' + tag + '.apk', state: 'uploaded', size: 69575362,
    digest: 'sha256:' + 'a'.repeat(64),
    browser_download_url: 'https://github.com/suneraimasha/daylo-website/releases/download/' + tag + '/Daylo-' + tag + '.apk',
  }],
});
test('landing page, responsive layout, assets and links', async ({ page }, testInfo) => {
  await page.route(latestApi, route => route.fulfill({ json: fixture('v2.10.3') }));
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Your day, all in one place.' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Personal diary' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Money tracker' })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBeTruthy();
  const assets = ['/images/twilight.webp', '/images/daylo-screens.png', '/images/finance-preview.png'];
  for (const asset of assets) expect((await page.request.get(asset)).ok()).toBeTruthy();
  const apk = 'https://github.com/suneraimasha/daylo-website/releases/download/v2.10.3/Daylo-v2.10.3.apk';
  await expect(page.locator('.release-meta')).toHaveText('v2.10.3 · 69.58 MB · Android 7+');
  await page.getByText('Show APK SHA-256').click();
  await expect(page.locator('.checksum code')).toHaveText('a'.repeat(64));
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
  await expect(page.getByRole('link', { name: /Release notes and SHA-256/ })).toHaveAttribute('href', 'https://github.com/suneraimasha/daylo-website/releases/tag/v2.10.3');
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

test('API rate limit falls back to latest stable page', async ({ page }) => {
  await page.route(latestApi, route => route.fulfill({ status: 403, body: '' }));
  const response = page.waitForResponse(latestApi);
  await page.goto('/');
  await response;
  await expect(page.locator('.hero .primary-button')).toHaveAttribute('href', latestPage);
  await expect(page.locator('.release-meta')).toHaveText('Android 7+');
});

test('new releases require a matching official APK, stable tag and digest', () => {
  const good = fixture('v3.0.0');
  expect(officialRelease(good)?.tag).toBe('v3.0.0');
  for (const bad of [null, {}, { ...good, prerelease: true }, { ...good, draft: true },
    fixture('v3.0.0-beta'), { ...good, assets: [] }, { ...good, assets: good.assets.concat(good.assets) }]) {
    expect(officialRelease(bad)).toBeNull();
  }
  for (const bad of [{ digest: null }, { size: 0 }, { name: 'wrong.apk' }, { browser_download_url: 'https://example.com/file.apk' }]) {
    expect(officialRelease({ ...good, assets: [{ ...good.assets[1], ...bad }] })).toBeNull();
  }
});
