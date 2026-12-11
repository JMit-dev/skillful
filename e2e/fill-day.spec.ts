import { expect, readWeek, test } from './fixtures';

test('fills out a day and keeps it after reloading', async ({
  fresh: page,
}) => {
  await page.goto('/day/2026-12-08');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'How was Tuesday?',
  );
  await page.getByRole('button', { name: 'Got it' }).click();

  const si = page.getByRole('group', { name: /Suicidal thoughts/ });
  await si.getByRole('button', { name: '0, Not at all' }).click();
  await page
    .getByRole('group', { name: /^Sadness/ })
    .getByRole('button', { name: '4, Very strong' })
    .click();
  await page
    .getByRole('group', { name: 'Action: Self-harm' })
    .getByRole('button', { name: 'No' })
    .click();
  await page
    .getByRole('group', { name: /Took medications/ })
    .getByRole('button', { name: 'Not taking' })
    .click();
  await page.getByLabel('Amount and type').fill('none');
  await page.getByLabel('Went to sleep').fill('23:30');
  await page
    .getByRole('group', { name: /Skill use today/ })
    .getByRole('button', { name: /^5,/ })
    .click();
  await page.getByRole('button', { name: /13\s*TIPP/ }).click();
  await page.getByRole('button', { name: /22\s*PLEASE skills/ }).click();
  await expect(page.getByText(/Saved on this device/)).toBeVisible();

  // Tapping a chosen rating again clears it, like the paper card.
  await page
    .getByRole('group', { name: /^Sadness/ })
    .getByRole('button', { name: '4, Very strong' })
    .click();
  await page
    .getByRole('group', { name: /^Sadness/ })
    .getByRole('button', { name: '3, Rather strong' })
    .click();

  await page.getByLabel('Amount and type').blur();
  await page.reload();
  await expect(
    page
      .getByRole('group', { name: /^Sadness/ })
      .getByRole('button', { name: '3, Rather strong' }),
  ).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByLabel('Amount and type')).toHaveValue('none');
  await expect(
    page.getByRole('link', { name: /Tuesday 8, filled in/ }),
  ).toBeVisible();

  const week = await readWeek(page);
  expect(week.days.tue).toMatchObject({
    urgeSi: 0,
    sadness: 3,
    actSelfHarm: 'no',
    meds: 'not-taking',
    drugAmount: 'none',
    sleptAt: '23:30',
    skillUse: 5,
    skills: [13, 22],
  });
});

test('moves between days and weeks', async ({ fresh: page }) => {
  await page.goto('/day/2026-12-08');
  await page.getByRole('link', { name: 'Next day' }).click();
  await expect(page).toHaveURL(/\/day\/2026-12-09$/);
  await page.getByRole('link', { name: 'Previous week' }).click();
  await expect(page).toHaveURL(/\/day\/2026-11-30$/);
  await expect(page.getByText('Week of Nov 30 – Dec 6')).toBeVisible();
});
