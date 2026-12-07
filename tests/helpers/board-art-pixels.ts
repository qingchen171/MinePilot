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
      // Phaser's backing surface and a CSS-resolution screenshot round fractional pixels independently.
      // Hold the entire template to one alignment within the contract's 1 CSS px tolerance.
      const phases = [0, -.5, .5, -1, 1];
      const matchesArtwork = (index: number) => {
        const rect = document.querySelector(`[data-cell-index="${index}"]`)!.getBoundingClientRect();
        const markerScale = Math.min(rect.width * box.width / sprite.width, rect.height * box.height / sprite.height);
        const markerWidth = sprite.width * markerScale * scaleX, markerHeight = sprite.height * markerScale * scaleY;
        const left = (rect.left - canvas.left + rect.width * box.centerX) * scaleX - markerWidth / 2;
        const top = (rect.top - canvas.top + rect.height * box.centerY) * scaleY - markerHeight / 2;
        const matchesAt = (phaseX: number, phaseY: number) => {
          const alignedLeft = left + phaseX * scaleX, alignedTop = top + phaseY * scaleY;
          const x = Math.floor(alignedLeft), y = Math.floor(alignedTop);
          const width = expectedCanvas.width = Math.ceil(alignedLeft + markerWidth) - x;
          const height = expectedCanvas.height = Math.ceil(alignedTop + markerHeight) - y;
          expectedContext.drawImage(sprite, alignedLeft - x, alignedTop - y, markerWidth, markerHeight);
          const expected = expectedContext.getImageData(0, 0, width, height).data;
          const actual = context.getImageData(x, y, width, height).data;
          // CSS zoom resamples edge pixels. Compare opaque interior pixels with the existing color tolerance.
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
        return phases.some((phaseX) => phases.some((phaseY) => matchesAt(phaseX, phaseY)));
      };
      const result = { targets: targets.map(matchesArtwork), controls: controls.map(matchesArtwork) };
      sprite.close();
      return result;
    }, { encoded: screenshot.toString('base64'), art, box: BOXES[art], targets, controls });
  }, { timeout: 15_000, message: `Phaser ${art} artwork aligns with DOM hit cells` })
    .toEqual({ targets: targets.map(() => true), controls: controls.map(() => false) });
}

export async function expectReadableFlag(page: Page, flagged: Buffer, index: number, neighbor: number) {
  await expect.poll(async () => {
    const unflagged = await page.locator('#game-stage canvas').screenshot({ scale: 'css' });
    return page.evaluate(async ({ unflagged, flagged, index, neighbor }) => {
      async function decode(base64: string) {
        const bitmap = await createImageBitmap(await (await fetch(`data:image/png;base64,${base64}`)).blob());
        const canvas = document.createElement('canvas');
        canvas.width = bitmap.width;
        canvas.height = bitmap.height;
        const context = canvas.getContext('2d')!;
        context.drawImage(bitmap, 0, 0);
        bitmap.close();
        return context;
      }
      const [previous, current] = await Promise.all([decode(unflagged), decode(flagged)]);
      const scene = document.querySelector('#game-stage canvas')!.getBoundingClientRect();
      function measure(cellIndex: number) {
        const rect = document.querySelector(`[data-cell-index="${cellIndex}"]`)!.getBoundingClientRect();
        const x = Math.ceil(rect.left - scene.left), y = Math.ceil(rect.top - scene.top);
        const side = Math.floor(rect.width);
        const a = previous.getImageData(x, y, side, side).data;
        const b = current.getImageData(x, y, side, side).data;
        let count = 0, outside = 0, firstRow = side, lastRow = -1;
        for (let row = 0; row < side; row++) for (let col = 0; col < side; col++) {
          const offset = (row * side + col) * 4;
          if (![0, 1, 2].some((channel) => Math.abs(a[offset + channel]! - b[offset + channel]!) >= 64))
            continue;
          count++;
          firstRow = Math.min(firstRow, row);
          lastRow = Math.max(lastRow, row);
          // Allow a one-pixel sampling fringe for fractional CSS cell origins.
          if (col < .72 * side - 1 || col > .98 * side + 1 || row < .06 * side - 1 || row > .46 * side + 1)
            outside++;
        }
        return { count, outside, height: lastRow + 1 - firstRow, side };
      }
      const mark = measure(index);
      // A strong silhouette distinguishes the small flag from the similar warm tile at actual play sizes.
      return {
        visible: mark.count >= Math.ceil(mark.side ** 2 * .032) && mark.height >= Math.floor(mark.side * .38),
        outside: mark.outside,
        neighbor: measure(neighbor).count,
      };
    }, { unflagged: unflagged.toString('base64'), flagged: flagged.toString('base64'), index, neighbor });
  }, { timeout: 8000, message: 'The rendered flag has a legible silhouette confined to its owning cell' })
    .toEqual({ visible: true, outside: 0, neighbor: 0 });
}
