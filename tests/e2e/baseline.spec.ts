import { expect, test } from '@playwright/test';

test('Phaser initializes in a real browser', async ({ page }) => {
  const pageErrors: Error[] = [];
  page.on('pageerror', (error) => pageErrors.push(error));

  await page.goto('/');

  await expect(page).toHaveTitle('MinePilot');
  await expect(page.locator('html')).toHaveAttribute('data-phaser-ready', 'true');
  await expect(page.locator('html')).toHaveAttribute('data-phaser-version', '3.90.0');
  await expect(page.getByRole('heading', { name: 'Home' })).toBeVisible();
  await expect(page.locator('#status')).toHaveText('');
  await expect(page.locator('#game canvas')).toHaveCount(1);
  expect(pageErrors).toEqual([]);
});
