import { expect, test } from '@playwright/test';

test('T02 · Produktsuche', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'Zurücksetzen' }).click();

  await page.getByLabel('Produktsuche').fill('fel');
  const produkte = page.locator('.product');
  await expect(produkte).toHaveCount(1);

  const produktname = produkte.getByRole('heading', { level: 2 });
  await expect(produktname).toHaveText('Apfelsaft');
});
