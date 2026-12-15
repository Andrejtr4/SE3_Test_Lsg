import { expect, test } from '@playwright/test';

test('T06 · Rabatt berechnen', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'Zurücksetzen' }).click();

  await page.getByTestId('product-1').getByRole('button', { name: 'Hinzufügen' }).click();
  await page.getByRole('button', { name: /Warenkorb \(/ }).click();
  await page.getByLabel('Rabattcode').fill('JUICE10');
  await page.getByRole('button', { name: 'Anwenden' }).click();
  await expect(page.locator('#subtotal')).toHaveText('2,49 €');
  const rabatt = page.locator('#discount');

  await expect(rabatt).toHaveText('0,25 €');
});
