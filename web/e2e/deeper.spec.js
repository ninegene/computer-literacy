import { test, expect } from '@playwright/test';

const lesson = '/en/lessons/wifi-and-internet/';

test('Go deeper is closed by default, opens by keyboard and shows its figure', async ({
  page,
}) => {
  await page.goto(lesson);
  const section = page.locator('details.deeper');
  await expect(section).not.toHaveAttribute('open', '');
  await section.locator('summary').focus();
  await page.keyboard.press('Enter');
  await expect(section).toHaveAttribute('open', '');
  const figure = section.getByRole('img');
  await expect(figure).toBeVisible();
  await expect(figure).toHaveAttribute('aria-label', /Wi-Fi radio link/);
  await expect(section.locator('figcaption')).toHaveText(/\S/);
  for (const link of await section.locator('a[href^="http"]').all()) {
    await expect(link).toHaveAttribute('target', '_blank');
    await expect(link).toHaveAttribute('rel', /noopener/);
  }
});

test('the outline link opens the section, and a term inside it opens a popup', async ({
  page,
}) => {
  await page.goto(lesson);
  await page.locator('.lesson-outline a[href="#deeper"]').click();
  await expect(page.locator('details.deeper')).toHaveAttribute('open', '');
  const term = page.locator('details.deeper button.term').first();
  await expect(term).toBeVisible();
  await term.click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(term).toBeFocused();
});

test('opening Go deeper does not change quiz answers or completion', async ({
  page,
}) => {
  await page.goto(lesson);
  await page.locator('details.deeper summary').click();
  await expect(page.locator('.quiz input[type=radio]:checked')).toHaveCount(0);
  await expect(page.locator('[data-confirm]')).not.toBeChecked();
});

test('a lesson without the section has no outline entry', async ({ page }) => {
  await page.goto('/en/lessons/email-and-sharing/');
  await expect(page.locator('details.deeper')).toHaveCount(0);
  await expect(page.locator('a[href="#deeper"]')).toHaveCount(0);
});

test('the figure fits a phone and a link to #deeper opens the section', async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto(`${lesson}#deeper`);
  await expect(page.locator('details.deeper')).toHaveAttribute('open', '');
  const box = await page.locator('details.deeper svg').boundingBox();
  expect(box.width).toBeLessThanOrEqual(360);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(360);
});
