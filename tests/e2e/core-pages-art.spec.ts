import { expect, test, type Locator } from '@playwright/test';

async function position(control: Locator) {
  const bounds = await control.boundingBox();
  expect(bounds).not.toBeNull();
  return { center: bounds!.x + bounds!.width / 2, top: bounds!.y, width: bounds!.width };
}

test('1366×768 production Home, Levels and Game use separate artwork and preserve a real Attempt', async ({ page }, info) => {
  await page.setViewportSize({ width: 1366, height: 768 });
  const imageFailures: string[] = [];
  page.on('requestfailed', (request) => {
    if (request.resourceType() === 'image') imageFailures.push(request.url());
  });
  page.on('response', (response) => {
    if (response.status() >= 400 && response.request().resourceType() === 'image') imageFailures.push(response.url());
  });
  await page.goto('/');
  const landingArt = await page.locator('main').evaluate(async (main) => {
    const style = getComputedStyle(main).backgroundImage;
    const foreground = getComputedStyle(main, '::before').backgroundImage;
    const urls = [style, foreground].map((rule) => rule.match(/url\("([^"]+)"\)/)?.[1]);
    return Promise.all(urls.map(async (url) => {
      if (!url) return 0;
      const image = new Image(); image.src = url;
      await image.decode();
      return image.naturalWidth;
    }));
  });
  expect(landingArt).toEqual([1672, 702]);
  await expect(page.getByRole('heading', { name: 'Home', exact: true })).toBeVisible();
  const launch = page.locator('#page [data-action="route-levels"]');
  const launchPosition = await position(launch);
  expect(launchPosition.center).toBeGreaterThan(600);
  expect(launchPosition.center).toBeLessThan(785);
  expect(launchPosition.top).toBeGreaterThan(510);
  expect(launchPosition.width).toBeGreaterThan(220);
  const shop = page.locator('#navigation [data-action="route-shop"]');
  expect((await position(shop)).center).toBeLessThan(240);
  await expect.poll(() => page.evaluate(() => performance.getEntriesByType('resource').some(({ name }) =>
    /\/shop-stall(?:-[\w-]+)?\.webp$/.test(new URL(name).pathname)))).toBe(true);
  await page.screenshot({ path: info.outputPath('slice-1-home-1366x768.png') });

  await shop.focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('#shop')).toBeVisible();
  await page.getByRole('button', { name: 'Home', exact: true }).click();
  expect(await page.evaluate(() => localStorage.getItem('minepilot:persistence:head'))).toBeNull();
  await launch.click();
  await expect(page.getByRole('heading', { name: 'Levels', exact: true })).toBeVisible();
  const actualLevels = page.locator('[data-level-id]');
  await expect(actualLevels).toHaveCount(1);
  await expect(actualLevels).toHaveAttribute('data-level-id', 'level-001');
  await expect(actualLevels).toHaveAccessibleName('Start level Level 1');
  const levelPosition = await position(actualLevels);
  expect(levelPosition.center).toBeGreaterThan(500);
  expect(levelPosition.center).toBeLessThan(755);
  expect(levelPosition.top).toBeGreaterThan(435);
  const numeralStroke = await actualLevels.locator('.core-level-name').evaluate((node) => {
    const style = getComputedStyle(node);
    return { color: style.webkitTextStrokeColor, width: style.webkitTextStrokeWidth };
  });
  expect(numeralStroke).toEqual({ color: 'rgb(41, 67, 16)', width: '2px' });
  expect(await page.evaluate(() => localStorage.getItem('minepilot:persistence:head'))).toBeNull();
  await page.screenshot({ path: info.outputPath('slice-1-levels-1366x768.png') });

  await actualLevels.click();
  await expect(page.locator('[data-cell-index]')).toHaveCount(81);
  await page.locator('[data-cell-index="40"]').click(); // Production L1 first step is safe.
  await page.locator('[data-cell-index="13"]').click({ button: 'right' });
  await expect(page.locator('[data-cell-index="40"]')).toHaveAttribute('data-character', 'true');
  await expect(page.locator('[data-cell-index="13"]')).toHaveAttribute('data-appearance', 'flagged');
  await expect.poll(() => page.locator('.game-item-art').evaluateAll((images) =>
    images.length === 4 && images.every((image) => (image as HTMLImageElement).naturalWidth > 0))).toBe(true);
  await page.screenshot({ path: info.outputPath('slice-1-game-1366x768.png') });

  const head = () => page.evaluate(() => JSON.parse(localStorage.getItem('minepilot:persistence:head')!).revision as number);
  const before = await head();
  await page.locator('#navigation [data-action="route-levels"]').click();
  await expect(actualLevels).toHaveAccessibleName('Continue Level 1');
  await actualLevels.click();
  expect(await head()).toBe(before);
  await page.reload();
  await page.getByRole('button', { name: 'Continue', exact: true }).click();
  await expect(page.locator('[data-cell-index="40"]')).toHaveAttribute('data-character', 'true');
  await expect(page.locator('[data-cell-index="13"]')).toHaveAttribute('data-appearance', 'flagged');
  expect(await head()).toBe(before);
  await page.locator('[data-cell-index="14"]').click({ button: 'right' });
  await expect(page.locator('[data-cell-index="14"]')).toHaveAttribute('data-appearance', 'flagged');
  expect(await head()).toBe(before + 1);
  expect(imageFailures).toEqual([]);
});

test('missing presentation artwork leaves readable native controls and legal actions', async ({ page }) => {
  await page.route(/\/core-pages\/(?:world|explorer|shop-stall|detection|flag)[^/]*\.(?:webp|png)$/, (route) => route.abort());
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Home', exact: true })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Shop', exact: true })).toBeVisible();
  await page.locator('#page [data-action="route-levels"]').click();
  await page.locator('[data-level-id="level-001"]').click();
  await expect(page.locator('.item-detection .game-item-art')).toBeHidden();
  await expect(page.locator('.item-detection')).toContainText('Detection');
  await page.locator('[data-cell-index="40"]').click();
  await page.locator('[data-cell-index="13"]').click({ button: 'right' });
  await expect(page.locator('[data-cell-index="13"]')).toHaveAttribute('data-appearance', 'flagged');
  await expect(page.locator('[data-cell-index="13"]')).toHaveAccessibleName(/Flagged cell/i);
});

test('narrow Home keeps existing navigation groups independently reachable', async ({ page }) => {
  for (const width of [320, 390]) {
    await page.setViewportSize({ width, height: 780 });
    await page.goto('/');
    const occluded = await page.locator('#navigation button').evaluateAll((controls) =>
      controls.filter((button) => {
        const rect = button.getBoundingClientRect();
        const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
        return !button.contains(hit);
      }).map((button) => (button as HTMLElement).dataset.action));
    expect(occluded, `navigation hit targets at ${width}px`).toEqual([]);
    await page.locator('#navigation [data-action="route-levels"]').click();
    await expect(page.locator('[data-level-id="level-001"]')).toBeVisible();
  }
});
