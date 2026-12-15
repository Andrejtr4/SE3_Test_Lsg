import { expect, test } from '@playwright/test';

test('T05 · Positionspreis', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'Zurücksetzen' }).click();

  await page.getByTestId('product-5').getByRole('button', { name: 'Hinzufügen' }).click();
  await page.getByRole('button', { name: /Warenkorb \(/ }).click();
  await page.getByRole('button', { name: 'Erdbeer-Smoothie Menge erhöhen' }).click();
  const preis = page.getByTestId('line-5');

  await expect(preis).toHaveText('8,98 €');
});
