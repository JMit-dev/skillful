import { readFileSync } from 'node:fs';
import { expect, readWeek, test, WEEK } from './fixtures';

test('exports all data as a JSON file', async ({ fresh: page }) => {
  await page.evaluate(
    ([key, week]) => localStorage.setItem(key, week),
    [
      `skillful:week:${WEEK}`,
      JSON.stringify({
        start: WEEK,
        days: { thu: { sadness: 4, skills: [1] } },
      }),
    ],
  );
  await page.goto('/settings');
  const download = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Save a copy' }).click();
  const file = await download;
  expect(file.suggestedFilename()).toMatch(
    /^skillful-backup-\d{4}-\d{2}-\d{2}\.json$/,
  );
  const data = JSON.parse(readFileSync(await file.path(), 'utf8'));
  expect(data).toMatchObject({ app: 'skillful', version: 1 });
  expect(data.weeks[0]).toMatchObject({
    start: WEEK,
    days: { thu: { sadness: 4, skills: [1] } },
  });
});

test('imports a Skillful backup and restores it', async ({ fresh: page }) => {
  const backup = {
    app: 'skillful',
    version: 1,
    exportedAt: new Date().toISOString(),
    weeks: [
      {
        start: WEEK,
        days: { mon: { joy: 5 } },
        weekly: { homework: 'Cope ahead' },
      },
    ],
  };
  await page.goto('/settings');
  await page.locator('input[type="file"]').setInputFiles({
    name: 'backup.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(backup)),
  });
  const sheet = page.getByRole('dialog', { name: 'Restore this backup?' });
  await expect(sheet).toContainText('1 week');
  await sheet.getByRole('button', { name: 'Restore' }).click();
  await expect(page.getByText('Restored 1 week.')).toBeVisible();
  expect((await readWeek(page)).days.mon.joy).toBe(5);
});

test('imports a backup saved from the group’s diary card site', async ({
  fresh: page,
}) => {
  const groupBackup = {
    kind: 'dbt-diary-card',
    saved: Date.now(),
    data: {
      [`dbtm-diary:${WEEK}`]: {
        days: {
          '3': {
            si: 0,
            sadness: 4,
            act_selfharm: 'no',
            urge0: 2,
            skilluse: 5,
            skills: [1, 13],
          },
        },
        week: { w_quit: 1, homework: 'TIPP' },
      },
      'dbtm-diary-settings': { urges: ['Isolate', ''], actions: ['', ''] },
    },
  };
  await page.goto(`/week/${WEEK}`);
  await page.locator('input[type="file"]').setInputFiles({
    name: 'diary-card.json',
    mimeType: 'application/json',
    buffer: Buffer.from(JSON.stringify(groupBackup)),
  });
  const sheet = page.getByRole('dialog', { name: 'Restore this backup?' });
  await expect(sheet).toContainText('group’s diary card site');
  await sheet.getByRole('button', { name: 'Restore' }).click();
  await expect(
    page.getByRole('button', { name: 'Sadness, Thursday: 4. Edit' }),
  ).toBeVisible();
  await expect(
    page.getByRole('button', { name: 'Isolate, Thursday: 2. Edit' }),
  ).toBeVisible();
});

test('rejects a file that is not a backup', async ({ fresh: page }) => {
  await page.goto('/settings');
  await page.locator('input[type="file"]').setInputFiles({
    name: 'notes.json',
    mimeType: 'application/json',
    buffer: Buffer.from('{"hello":"world"}'),
  });
  await expect(
    page.getByText('isn’t a diary backup Skillful recognizes'),
  ).toBeVisible();
});

test('opens a printable one-page card', async ({ fresh: page }) => {
  await page.goto(`/week/${WEEK}`);
  await page.getByRole('link', { name: 'Print or save as PDF' }).click();
  await expect(page).toHaveURL(new RegExp(`/print/${WEEK}$`));
  await expect(
    page.getByText('Dialectical Behavior Therapy Diary Card'),
  ).toBeVisible();
  await page.emulateMedia({ media: 'print' });
  await expect(page.getByRole('link', { name: 'Back to week' })).toBeHidden();
});
