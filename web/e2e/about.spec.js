import { test, expect } from '@playwright/test';

// Skip the first-visit device dialog, which would cover the page.
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem(
      'computer-literacy.settings.v1',
      JSON.stringify({ onboarded: true }),
    ),
  );
});

test('the About page is linked from the navigation and the footer', async ({
  page,
}) => {
  await page.goto('/en/');
  await page
    .getByRole('navigation', { name: 'Main navigation' })
    .getByRole('link', { name: 'About' })
    .click();
  await expect(page).toHaveURL(/\/en\/about\/$/);
  await expect(
    page.getByRole('heading', { level: 1, name: 'About this site' }),
  ).toBeVisible();
  await expect(
    page.getByRole('link', { name: 'About', exact: true }).last(),
  ).toBeVisible();
  await expect(
    page
      .getByRole('navigation', { name: 'Main navigation' })
      .getByRole('link', {
        name: 'About',
      }),
  ).toHaveAttribute('aria-current', 'page');
});

test('the About page says progress stays in the browser and links to a first lesson', async ({
  page,
}) => {
  await page.goto('/en/about/');
  await expect(page.locator('#progress')).toContainText('this device only');
  await expect(page.locator('main')).toContainText('self-education only');
  await page.getByRole('link', { name: /Start with the first lesson/ }).click();
  await expect(page).toHaveURL(/\/en\/lessons\/what-is-a-computer\/$/);
});

test('the home page links to the progress explanation', async ({ page }) => {
  await page.goto('/en/');
  await page.getByRole('link', { name: 'How this works' }).click();
  await expect(page).toHaveURL(/\/en\/about\/#progress$/);
});
