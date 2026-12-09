/**
 * Manual inspection script: header layout at mobile widths.
 * Saves screenshots + overflow measurements to /screenshots/.
 * Not part of the regular CI suite — run with:
 *   npx playwright test e2e/header-mobile-screenshots.spec.ts --project="Desktop Chrome"
 */
import * as fs from 'fs';
import * as path from 'path';

import { test, expect } from '@playwright/test';

// Cold server warm-up on first hits can take >30 s; bump the per-test limit.
test.setTimeout(120_000);

const WIDTHS = [320, 375, 425, 768, 1280] as const;
const ROUTES = ['/', '/about', '/draft'] as const;

const screenshotsDir = path.join(process.cwd(), 'screenshots');

test.beforeAll(() => {
  fs.mkdirSync(screenshotsDir, { recursive: true });
});

for (const width of WIDTHS) {
  for (const route of ROUTES) {
    test(`header at ${width}px on ${route}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 812 });
      await page.goto(route);
      await page.waitForLoadState('networkidle');

      // Measure horizontal overflow on <html> and <body>
      const overflow = await page.evaluate(() => {
        const html = document.documentElement;
        const body = document.body;
        return {
          htmlScrollWidth: html.scrollWidth,
          htmlClientWidth: html.clientWidth,
          bodyScrollWidth: body.scrollWidth,
          bodyClientWidth: body.clientWidth,
          htmlOverflow: html.scrollWidth - html.clientWidth,
          bodyOverflow: body.scrollWidth - body.clientWidth,
        };
      });

      const label = `${width}px${route.replace(/\//g, '-') || '-home'}`;
      const screenshotPath = path.join(screenshotsDir, `header-${label}.png`);
      await page.screenshot({ path: screenshotPath, fullPage: false });

      console.log(
        `[${width}px ${route}] overflow: html=${overflow.htmlOverflow}px body=${overflow.bodyOverflow}px | scrollW=${overflow.htmlScrollWidth} clientW=${overflow.htmlClientWidth}`,
      );

      // Fail the test if there's horizontal overflow
      expect(
        overflow.htmlOverflow,
        `Horizontal overflow on <html> at ${width}px on ${route}`,
      ).toBe(0);
      expect(
        overflow.bodyOverflow,
        `Horizontal overflow on <body> at ${width}px on ${route}`,
      ).toBe(0);
    });
  }
}
