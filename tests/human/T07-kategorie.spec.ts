import { expect, test } from '@playwright/test';

test('T07 · Kategorie Smoothie', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'Zurücksetzen' }).click();

  await page.getByLabel('Kategorie').selectOption('Smoothie');
  const produkte = page.locator('.product');
  await expect(produkte.getByRole('heading', { name: 'Erdbeer-Smoothie' })).toBeVisible();
  await expect(produkte.getByRole('heading', { name: 'Bananen-Smoothie' })).toBeVisible();
  await expect(produkte.getByRole('heading', { name: 'Kiwi-Smoothie' })).toBeVisible();

  await expect(produkte).toHaveCount(3);
});
