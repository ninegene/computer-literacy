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
  await expect(page.getByText(/Lesson confirmed. Pass the quiz/)).toBeVisible();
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
  await expect(other.getByText(/Quiz passed. Confirm/)).toBeVisible();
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

  await first.close();
  await second.close();
});

test('repeated imports do not duplicate progress', async ({ page }) => {
  await page.goto('/en/settings/');
  const backup = {
    name: 'progress.json',
    mimeType: 'application/json',
    buffer: Buffer.from(
      JSON.stringify({
        formatVersion: 1,
        records: [
          {
            id: 'wifi-and-internet',
            version: 1,
            confirmed: true,
            passed: true,
          },
        ],
      }),
    ),
  };
  await page.locator('[data-import]').setInputFiles(backup);
  await page.getByRole('button', { name: 'Import progress' }).click();
  await expect(page.getByText('Progress imported successfully.')).toBeVisible();
  await page.locator('[data-import]').setInputFiles(backup);
  await expect(page.locator('[data-import-summary]')).toContainText(
    'add 0 and update 0',
  );
});

test('invalid backups do not erase existing progress', async ({ page }) => {
  await page.goto('/en/lessons/wifi-and-internet/');
  await page.getByLabel(/I finished this lesson/).check();
  await expect(page.getByText(/Lesson confirmed. Pass the quiz/)).toBeVisible();
  await page.goto('/en/settings/');
  await page.locator('[data-import]').setInputFiles({
    name: 'bad.json',
    mimeType: 'application/json',
    buffer: Buffer.from('{"formatVersion":2,"records":[]}'),
  });
  await expect(page.locator('[data-import-message]')).toContainText(
    'not a supported progress file',
  );
  await page.goto('/en/lessons/wifi-and-internet/');
  await expect(page.getByLabel(/I finished this lesson/)).toBeChecked();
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

test('preserves simultaneous progress changes in separate tabs', async ({
  context,
}) => {
  const first = await context.newPage();
  const second = await context.newPage();
  await first.goto('/en/lessons/what-is-a-computer/');
  await second.goto('/en/lessons/wifi-and-internet/');
  await Promise.all([
    first.getByLabel(/I finished this lesson/).check(),
    second.getByLabel(/I finished this lesson/).check(),
  ]);
  await expect(
    first.getByText(/Lesson confirmed. Pass the quiz/),
  ).toBeVisible();
  await expect(
    second.getByText(/Lesson confirmed. Pass the quiz/),
  ).toBeVisible();
  const records = await first.evaluate(() =>
    JSON.parse(localStorage.getItem('computer-literacy.progress.v1')),
  );
  expect(records).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ id: 'what-is-a-computer', confirmed: true }),
      expect.objectContaining({ id: 'wifi-and-internet', confirmed: true }),
    ]),
  );
});

test('replays a failed change without erasing another tab', async ({
  context,
}) => {
  const first = await context.newPage();
  const second = await context.newPage();
  await first.goto('/en/lessons/what-is-a-computer/');
  await second.goto('/en/lessons/wifi-and-internet/');
  await first.evaluate(() => {
    window.originalSetItem = Storage.prototype.setItem;
    Storage.prototype.setItem = () => {
      throw new Error('full');
    };
  });
  await first.getByLabel(/I finished this lesson/).check();
  await expect(first.locator('[data-storage-warning]')).toBeVisible();
  await second.getByLabel(/I finished this lesson/).check();
  await expect(
    second.getByText(/Lesson confirmed. Pass the quiz/),
  ).toBeVisible();
  await first.evaluate(() => {
    Storage.prototype.setItem = window.originalSetItem;
  });
  await first.getByLabel(/I finished this lesson/).uncheck();
  await expect(first.locator('[data-storage-warning]')).toBeHidden();
  const records = await first.evaluate(() =>
    JSON.parse(localStorage.getItem('computer-literacy.progress.v1')),
  );
  expect(records).toEqual(
    expect.arrayContaining([
      expect.objectContaining({ id: 'what-is-a-computer', confirmed: false }),
      expect.objectContaining({ id: 'wifi-and-internet', confirmed: true }),
    ]),
  );
});

test('next lesson honors the selected phone', async ({ page }) => {
  await page.goto('/en/settings/');
  await page.locator('[data-device][value="ios"]').check();
  await page.goto('/en/lessons/what-is-a-computer/');
  await expect(page.locator('[data-next-platform="ios"]')).toBeVisible();
  await expect(page.locator('[data-next-platform="windows"]')).toBeHidden();
});

test('selected device lessons count only when each selected variant is complete', async ({
  page,
}) => {
  await page.goto('/en/settings/');
  await page.locator('[data-device][value="windows"]').check();
  await page.locator('[data-device][value="ios"]').check();
  await page.evaluate(() =>
    localStorage.setItem(
      'computer-literacy.progress.v1',
      JSON.stringify([
        {
          id: 'device-navigation-windows',
          version: 1,
          confirmed: true,
          passed: true,
        },
      ]),
    ),
  );
  await page.goto('/en/');
  await expect(page.locator('[data-completed-count]').first()).toHaveText('0');
  await expect(
    page.locator('[data-recommended] a[href*="device-navigation-ios"]'),
  ).toBeVisible();
});

test('quiz questions have four answers and a wrong answer is cleared for a retry', async ({
  page,
}) => {
  await page.goto('/en/lessons/wifi-and-internet/');
  for (const fieldset of await page.locator('[data-question]').all())
    await expect(fieldset.locator('input[type=radio]')).toHaveCount(4);
  await page.getByLabel('The device has a strong local Wi-Fi signal').check();
  await page.getByLabel('Assume the phone screen is broken').check();
  await page.getByRole('button', { name: /check answer/i }).click();
  await expect(page.locator('[data-quiz-feedback]')).toContainText('1 / 2');
  await expect(
    page.getByLabel('The device has a strong local Wi-Fi signal'),
  ).toBeChecked();
  await expect(
    page.getByLabel('Assume the phone screen is broken'),
  ).not.toBeChecked();
});

test('quiz results appear in colored boxes with a state', async ({ page }) => {
  await page.goto('/en/lessons/wifi-and-internet/');
  await page.getByLabel('The device has a strong local Wi-Fi signal').check();
  await page.getByLabel('Assume the phone screen is broken').check();
  await page.getByRole('button', { name: /check answer/i }).click();
  const boxes = page.locator('[data-question-feedback]');
  await expect(boxes.nth(0)).toHaveAttribute('data-state', 'correct');
  await expect(boxes.nth(0)).toContainText('Correct.');
  await expect(boxes.nth(1)).toHaveAttribute('data-state', 'incorrect');
  await expect(boxes.nth(1)).toContainText('Not quite.');
  await expect(page.locator('[data-quiz-feedback]')).toHaveAttribute(
    'data-state',
    'retry',
  );
  // Changing an answer dims the old message instead of removing it.
  await page
    .getByLabel('Check the router or internet provider connection')
    .check();
  await expect(page.locator('[data-question]').nth(1)).toHaveClass(/is-stale/);
  await expect(boxes.nth(1)).toContainText('Not quite.');
  await page.getByRole('button', { name: /check answer/i }).click();
  await expect(page.locator('[data-quiz-feedback]')).toHaveAttribute(
    'data-state',
    'pass',
  );
  await expect(page.locator('[data-question]').nth(1)).not.toHaveClass(
    /is-stale/,
  );
  await page.getByLabel(/I finished this lesson/).check();
  await expect(page.locator('[data-completion-message]')).toHaveAttribute(
    'data-state',
    'pass',
  );
});

test('home shows progress first once a skill is finished', async ({ page }) => {
  await page.goto('/en/');
  const progress = page.locator('[data-progress-section]');
  const hero = page.locator('.hero');
  // New learner: introduction first, no continue button or skills list.
  expect((await progress.boundingBox()).y > (await hero.boundingBox()).y).toBe(
    true,
  );
  await expect(page.locator('[data-progress-more]')).toBeHidden();
  await page.evaluate(() =>
    localStorage.setItem(
      'computer-literacy.settings.v1',
      JSON.stringify({ onboarded: true }),
    ),
  );
  await page.evaluate(() =>
    localStorage.setItem(
      'computer-literacy.progress.v1',
      JSON.stringify([
        { id: 'what-is-a-computer', version: 1, confirmed: true, passed: true },
        { id: 'wifi-and-internet', version: 1, confirmed: true, passed: false },
      ]),
    ),
  );
  await page.reload();
  expect((await progress.boundingBox()).y < (await hero.boundingBox()).y).toBe(
    true,
  );
  await expect(page.locator('[data-completed-count]').first()).toHaveText('1');
  await expect(page.locator('[data-in-progress-note]')).toHaveText(
    ' · 1 in progress',
  );
  await expect(page.locator('[data-continue]')).toContainText(
    'Continue: Why full Wi-Fi bars don’t guarantee internet access',
  );
  const details = page.locator('.completed-skills');
  await expect(details).not.toHaveAttribute('open', '');
  await details.locator('summary').click();
  await expect(
    details.getByText('What makes a device a computer?'),
  ).toBeVisible();
  await expect(
    details.getByRole('link', { name: /Review What makes a device/ }),
  ).toBeVisible();
});
