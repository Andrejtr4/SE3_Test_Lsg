import { expect, test } from '@playwright/test';

test('T01 · Orangensaft-Menge', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'Zurücksetzen' }).click();

  await page.getByTestId('product-2').getByRole('button', { name: 'Hinzufügen' }).click();
  await page.getByRole('button', { name: /Warenkorb \(/ }).click();
  await page.getByRole('button', { name: 'Orangensaft Menge erhöhen' }).click();
  const menge = page.getByTestId('quantity-2');

  await expect(menge).toHaveText('2');
});
