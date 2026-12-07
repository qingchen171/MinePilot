import { expect, type Page } from '@playwright/test';

const BOXES = {
  flag: { centerX: .85, centerY: .26, width: .26, height: .40 },
  mine: { centerX: .85, centerY: .26, width: .26, height: .40 },
  obstacle: { centerX: .5, centerY: .43, width: .62, height: .62 },
};

/** Compare actual Phaser pixels with the appearance's delivered sprite in the DOM hit cell. */
export async function expectBoardArtwork(page: Page, art: keyof typeof BOXES,
  targets: readonly number[], controls: readonly number[]) {
  await expect.poll(async () => {
    // CSS-resolution capture samples the composited DPR2/zoomed scene without large pixel-array transfers.
    const screenshot = await page.locator('#game-stage canvas').screenshot({ scale: 'css' });
    return page.evaluate(async ({ encoded, art, box, targets, controls }) => {
      const url = performance.getEntriesByType('resource').find(({ name }) =>
        new RegExp(`/${art}(?:-[\\w-]+)?\\.png$`).test(new URL(name).pathname))?.name;
      if (!url) return null;
      const [bitmap, sprite] = await Promise.all([
        createImageBitmap(await (await fetch(`data:image/png;base64,${encoded}`)).blob()),
        createImageBitmap(await (await fetch(url)).blob()),
      ]);
      const scratch = document.createElement('canvas');
      scratch.width = bitmap.width;
      scratch.height = bitmap.height;
      const context = scratch.getContext('2d')!;
      context.drawImage(bitmap, 0, 0);
      bitmap.close();
      const canvas = document.querySelector('#game-stage canvas')!.getBoundingClientRect();
      const scaleX = scratch.width / canvas.width, scaleY = scratch.height / canvas.height;
      const expectedCanvas = document.createElement('canvas');
      const expectedContext = expectedCanvas.getContext('2d')!;
      const matchesArtwork = (index: number) => {
        const rect = document.querySelector(`[data-cell-index="${index}"]`)!.getBoundingClientRect();
        const markerScale = Math.min(rect.width * box.width / sprite.width, rect.height * box.height / sprite.height);
        const markerWidth = sprite.width * markerScale * scaleX, markerHeight = sprite.height * markerScale * scaleY;
        const left = (rect.left - canvas.left + rect.width * box.centerX) * scaleX - markerWidth / 2;
        const top = (rect.top - canvas.top + rect.height * box.centerY) * scaleY - markerHeight / 2;
        const x = Math.floor(left), y = Math.floor(top);
        const width = expectedCanvas.width = Math.ceil(left + markerWidth) - x;
        const height = expectedCanvas.height = Math.ceil(top + markerHeight) - y;
        expectedContext.drawImage(sprite, left - x, top - y, markerWidth, markerHeight);
        const expected = expectedContext.getImageData(0, 0, width, height).data;
        const actual = context.getImageData(x, y, width, height).data;
        // CSS zoom resamples edge pixels. Compare opaque interior pixels with generous color tolerance.
        const opaque = (offset: number) => expected[offset + 3]! >= 250;
        let samples = 0, matching = 0;
        for (let row = 1; row < height - 1; row++) for (let col = 1; col < width - 1; col++) {
          const i = (row * width + col) * 4;
          if (![i, i - 4, i + 4, i - width * 4, i + width * 4].every(opaque)) continue;
          samples++;
          if ([0, 1, 2].every((channel) => Math.abs(expected[i + channel]! - actual[i + channel]!) < 48))
            matching++;
        }
        return samples >= 12 && matching / samples >= .57;
      };
      const result = { targets: targets.map(matchesArtwork), controls: controls.map(matchesArtwork) };
      sprite.close();
      return result;
    }, { encoded: screenshot.toString('base64'), art, box: BOXES[art], targets, controls });
  }, { timeout: 15_000, message: `Phaser ${art} artwork aligns with DOM hit cells` })
    .toEqual({ targets: targets.map(() => true), controls: controls.map(() => false) });
}
