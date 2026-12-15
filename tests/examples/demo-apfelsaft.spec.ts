import { expect, test } from '@playwright/test';

test('Demo · Ein Apfelsaft liegt im Warenkorb', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'Zurücksetzen' }).click();

  await page.getByTestId('product-1').getByRole('button', { name: 'Hinzufügen' }).click();
  await page.getByRole('button', { name: /Warenkorb \(/ }).click();

  const apfelsaftMenge = page.getByTestId('quantity-1');
  await expect(apfelsaftMenge).toHaveText('1');
});
