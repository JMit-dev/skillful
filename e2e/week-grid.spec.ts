import { expect, readWeek, test, WEEK } from './fixtures';

test('edits the week grid by tapping cells', async ({ fresh: page }) => {
  await page.evaluate(
    ([key, week]) => localStorage.setItem(key, week),
    [
      `skillful:week:${WEEK}`,
      JSON.stringify({ start: WEEK, days: { mon: { anger: 2 } } }),
    ],
  );
  await page.goto(`/week/${WEEK}`);
  await expect(
    page.getByRole('button', { name: 'Anger, Monday: 2. Edit' }),
  ).toBeVisible();

  await page
    .getByRole('button', { name: 'Joy, Saturday: empty. Edit' })
    .click();
  const sheet = page.getByRole('dialog');
  await expect(sheet).toBeVisible();
  await sheet.getByRole('button', { name: '4, Very strong' }).click();
  await sheet.getByRole('button', { name: 'Done' }).click();
  await expect(sheet).toBeHidden();
  await expect(
    page.getByRole('button', { name: 'Joy, Saturday: 4. Edit' }),
  ).toBeVisible();

  await page
    .getByRole('button', { name: 'Self-harm, Sunday: empty. Edit' })
    .click();
  await page.getByRole('dialog').getByRole('button', { name: 'Yes' }).click();
  await page.keyboard.press('Escape');
  await expect(
    page.getByRole('button', { name: 'Self-harm, Sunday: yes. Edit' }),
  ).toBeVisible();

  await page.getByRole('button', { name: 'Show all 31' }).click();
  await page
    .getByRole('button', { name: 'Check the facts, Wednesday' })
    .click();
  await expect(
    page.getByRole('button', { name: 'Check the facts, Wednesday' }),
  ).toHaveAttribute('aria-pressed', 'true');

  await page
    .getByRole('group', { name: /Urge to quit therapy/ })
    .getByRole('button', { name: '1, A little bit' })
    .click();
  await page.getByLabel('Homework').fill('Practice TIPP twice');
  await page.getByLabel('Homework').blur();

  const week = await readWeek(page);
  expect(week.days.sat.joy).toBe(4);
  expect(week.days.sun.actSelfHarm).toBe('yes');
  expect(week.days.wed.skills).toEqual([24]);
  expect(week.weekly).toMatchObject({
    urgeQuit: 1,
    homework: 'Practice TIPP twice',
  });
  await expect(page.getByText('How often you filled this out:')).toContainText(
    '4–6 times',
  );
});

test('clears a week only after confirming', async ({ fresh: page }) => {
  await page.evaluate(
    ([key, week]) => localStorage.setItem(key, week),
    [
      `skillful:week:${WEEK}`,
      JSON.stringify({ start: WEEK, days: { mon: { joy: 1 } } }),
    ],
  );
  await page.goto(`/week/${WEEK}`);
  await page.getByRole('button', { name: 'Clear this week' }).click();
  await page
    .getByRole('dialog')
    .getByRole('button', { name: 'Keep it' })
    .click();
  expect(await readWeek(page)).not.toBeNull();
  await page.getByRole('button', { name: 'Clear this week' }).click();
  await page
    .getByRole('dialog')
    .getByRole('button', { name: 'Clear this week' })
    .click();
  expect(await readWeek(page)).toBeNull();
});
