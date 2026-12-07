import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

test('exports, previews and merges progress across browser contexts', async ({
  browser,
}) => {
  const first = await browser.newContext({ acceptDownloads: true });
  const page = await first.newPage();
  await page.goto('/en/lessons/wifi-and-internet/');
  await page.getByLabel('The device has a strong local Wi-Fi signal').check();
  await page.getByLabel('Assume the phone screen is broken').check();
  await page.getByRole('button', { name: /check answer/i }).click();
  await expect(page.locator('[data-quiz-feedback]')).toContainText('1 / 2');
  await page
    .getByLabel('Check the router or internet provider connection')
    .check();
  await page.getByRole('button', { name: /check answer/i }).click();
  await page.getByLabel(/I finished this lesson/).check();
  await expect(page.getByText('Lesson complete. Nicely done!')).toBeVisible();
  await page.goto('/en/lessons/what-is-a-computer/');
  await page.getByLabel(/I finished this lesson/).check();
  await page.goto('/en/settings/');
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: /export progress/i }).click();
  const download = await downloadPromise;
  const file = await download.path();
  const backup = JSON.parse(await readFile(file, 'utf8'));
  expect(backup.records).toEqual(
    expect.arrayContaining([
      expect.objectContaining({
        id: 'wifi-and-internet',
        confirmed: true,
        passed: true,
      }),
      expect.objectContaining({
        id: 'what-is-a-computer',
        confirmed: true,
        passed: false,
      }),
    ]),
  );

  const second = await browser.newContext();
  const other = await second.newPage();
  await other.goto('/en/lessons/what-is-a-computer/');
  await other.getByLabel('A messaging app').check();
  await other.getByLabel('The tap on the screen').check();
  await other.getByRole('button', { name: /check answer/i }).click();
  await other.goto('/en/settings/');
  await other.locator('[data-import]').setInputFiles(file);
  await expect(other.locator('[data-import-summary]')).toContainText(
    'add 1 and update 1',
  );
  await other.getByRole('button', { name: 'Import progress' }).click();
  await expect(
    other.getByText('Progress imported successfully.'),
  ).toBeVisible();
  await other.goto('/en/lessons/what-is-a-computer/v1/');
  await expect(other.getByText('Lesson complete. Nicely done!')).toBeVisible();
  await other.goto('/en/lessons/wifi-and-internet/');
  await expect(other.getByText('Lesson complete. Nicely done!')).toBeVisible();

  await other.goto('/en/settings/');
  await other.locator('[data-import]').setInputFiles(file);
  await expect(other.locator('[data-import-summary]')).toContainText(
    'add 0 and update 0',
  );
  await other.getByRole('button', { name: 'Import progress' }).click();
  await other.locator('[data-import]').setInputFiles({
    name: 'bad.json',
    mimeType: 'application/json',
    buffer: Buffer.from('{"formatVersion":2,"records":[]}'),
  });
  await expect(other.locator('[data-import-message]')).toContainText(
    'not a supported progress file',
  );
  await other.goto('/en/lessons/wifi-and-internet/');
  await expect(other.getByText('Lesson complete. Nicely done!')).toBeVisible();
  await first.close();
  await second.close();
});

test('keeps progress visible during the page session when storage is full', async ({
  page,
}) => {
  await page.goto('/en/lessons/what-is-a-computer/');
  await page.getByLabel(/I finished this lesson/).check();
  await page.evaluate(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException('Storage is full', 'QuotaExceededError');
    };
  });
  await page.getByLabel('A messaging app').check();
  await page.getByLabel('The tap on the screen').check();
  await page.getByRole('button', { name: /check answer/i }).click();
  await expect(page.getByText('Lesson complete. Nicely done!')).toBeVisible();
  await expect(page.locator('[data-storage-warning]')).toBeVisible();
  await page.getByLabel(/I finished this lesson/).uncheck();
  await expect(page.getByText(/Quiz passed. Confirm/)).toBeVisible();
});
