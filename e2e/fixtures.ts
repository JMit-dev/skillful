import { test as base, expect, type Page } from '@playwright/test';

export const WEEK = '2026-12-07';

/** Start every test from an empty device. */
export const test = base.extend<{ fresh: Page }>({
  fresh: async ({ page }, use) => {
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await use(page);
  },
});

export { expect };

export async function readWeek(page: Page, start = WEEK) {
  return page.evaluate(
    (key) => JSON.parse(localStorage.getItem(key) ?? 'null'),
    `skillful:week:${start}`,
  );
}
