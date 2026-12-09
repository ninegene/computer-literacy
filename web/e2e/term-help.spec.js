import { test, expect } from '@playwright/test';

const lesson = '/en/lessons/wifi-and-internet/';
const checked = (page) =>
  page.locator('.quiz input[type=radio]:checked').count();

test('a term opens a definition, and Escape returns to the same word', async ({
  page,
}) => {
  await page.goto(lesson);
  const term = page.locator('.article-body button.term').first();
  await expect(term).toBeVisible();
  const scroll = await page.evaluate(() => scrollY);
  await term.click();
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('heading')).toHaveText(/\S/);
  expect(await page.evaluate(() => scrollY)).toBe(scroll);
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(term).toBeFocused();
});

test('terms work with the keyboard and close from either button', async ({
  page,
}) => {
  await page.goto(lesson);
  const term = page.locator('.article-body button.term').first();
  await term.focus();
  await page.keyboard.press('Enter');
  const dialog = page.getByRole('dialog');
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole('button', { name: 'Close' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(dialog).toBeHidden();
  await expect(term).toBeFocused();
  await page.keyboard.press('Space');
  await expect(dialog).toBeVisible();
  await dialog.getByRole('button', { name: 'Back to the lesson' }).click();
  await expect(dialog).toBeHidden();
  await expect(term).toBeFocused();
});

test('reference links open in a new window without opener access', async ({
  page,
}) => {
  await page.goto('/en/lessons/address-to-server/');
  await page
    .locator('.article-body button.term', { hasText: 'DNS' })
    .first()
    .click();
  const links = page.getByRole('dialog').locator('.term-links a');
  expect(await links.count()).toBeGreaterThan(0);
  for (const link of await links.all()) {
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', /noopener/);
    await expect(link).toHaveAttribute('href', /^https:\/\//);
  }
});

test('opening a term in the quiz does not choose, mark or reveal an answer', async ({
  page,
}) => {
  await page.goto(lesson);
  const quizTerms = page.locator('.quiz fieldset label button.term');
  expect(await quizTerms.count()).toBeGreaterThan(0);
  const order = () =>
    page.locator('.quiz fieldset').first().locator('label').allInnerTexts();
  const before = await order();

  await quizTerms.first().click();
  await expect(page.getByRole('dialog')).toBeVisible();
  expect(await checked(page)).toBe(0);
  await page.keyboard.press('Escape');
  expect(await checked(page)).toBe(0);
  await expect(page.locator('.quiz .result:not(:empty)')).toHaveCount(0);
  await expect(page.locator('.quiz .is-correct')).toHaveCount(0);
  expect(await order()).toEqual(before);

  // The keyboard works inside an answer too, and an answer already chosen stays chosen.
  await page
    .getByLabel('Check the router or internet provider connection')
    .check();
  await quizTerms.first().focus();
  await page.keyboard.press('Enter');
  await page.keyboard.press('Escape');
  expect(await checked(page)).toBe(1);
  await expect(page.locator('.quiz .result:not(:empty)')).toHaveCount(0);
  await expect(page.locator('.quiz fieldset[data-state]')).toHaveCount(0);
});

test('quizzes still shuffle and retry after a term was opened', async ({
  page,
}) => {
  await page.goto('/en/lessons/what-is-a-computer/');
  await page.locator('.article-body button.term').first().click();
  await page.keyboard.press('Escape');
  await page.getByLabel('A touchscreen').check();
  await page.getByLabel('The tap on the screen').check();
  await page.getByRole('button', { name: /check answer/i }).click();
  await expect(page.locator('[data-quiz-feedback]')).toContainText('1 / 2');
  // The wrong answer was cleared for a fresh try.
  expect(await checked(page)).toBe(1);
  await page.getByLabel('A messaging app').check();
  await page.getByRole('button', { name: /check answer/i }).click();
  await expect(page.locator('[data-quiz-feedback]')).toContainText('2 / 2');
});

test('the explanation fits a narrow phone screen', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 640 });
  await page.goto(lesson);
  await page.locator('.article-body button.term').first().click();
  const dialog = page.getByRole('dialog');
  // Poll, so the short entrance animation has finished.
  await expect
    .poll(async () => {
      const box = await dialog.boundingBox();
      return (
        box.x >= 0 && box.x + box.width <= 360 && box.y + box.height <= 640
      );
    })
    .toBe(true);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(360);
});
