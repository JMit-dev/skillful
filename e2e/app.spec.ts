import AxeBuilder from '@axe-core/playwright';
import { expect, test, WEEK } from './fixtures';

const ROUTES = ['/', `/week/${WEEK}`, '/skills', '/history', '/settings'];

for (const route of ROUTES) {
  test(`has no WCAG AA violations on ${route}`, async ({ fresh: page }) => {
    await page.goto(route);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
  });
}

test('searches the skills reference', async ({ fresh: page }) => {
  await page.goto('/skills');
  await page.getByRole('searchbox', { name: 'Search skills' }).fill('distract');
  await expect(
    page.getByRole('heading', { name: /Wise Mind ACCEPTS/ }),
  ).toBeVisible();
  await expect(page.getByRole('heading', { name: 'DEAR MAN' })).toBeHidden();
  await expect(page).toHaveURL(/q=distract/);
});

test('locks with a PIN and unlocks again', async ({ fresh: page }) => {
  await page.goto('/settings');
  await page.getByRole('button', { name: 'Set a PIN' }).click();
  const pad = page.getByRole('dialog');
  for (const d of '2468')
    await pad.getByRole('button', { name: d, exact: true }).click();
  await pad.getByRole('button', { name: 'Next' }).click();
  for (const d of '2468')
    await pad.getByRole('button', { name: d, exact: true }).click();
  await pad.getByRole('button', { name: 'Save PIN' }).click();
  await expect(page.getByText('PIN saved.')).toBeVisible();

  await page.reload();
  await expect(
    page.getByRole('heading', { name: 'Enter your PIN' }),
  ).toBeVisible();
  for (const d of '2468')
    await page.getByRole('button', { name: d, exact: true }).click();
  await page.getByRole('button', { name: 'Unlock' }).click();
  await expect(
    page.getByRole('heading', { name: 'Settings', level: 1 }),
  ).toBeVisible();
});

test('keeps working offline once installed', async ({
  fresh: page,
  context,
}) => {
  await page.goto('/');
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready;
  });
  await page.reload();
  await context.setOffline(true);
  await page.goto('/skills');
  await expect(
    page.getByRole('heading', { name: 'Skills', level: 1 }),
  ).toBeVisible();
  await context.setOffline(false);
});
