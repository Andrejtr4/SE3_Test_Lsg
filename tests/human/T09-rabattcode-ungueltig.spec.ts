import { expect, test } from '@playwright/test';

test('T09 · Ungültiger Rabattcode', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'Zurücksetzen' }).click();

  await page.getByTestId('product-1').getByRole('button', { name: 'Hinzufügen' }).click();
  await page.getByRole('button', { name: /Warenkorb \(/ }).click();
  await page.getByLabel('Rabattcode').fill('INVALID');
  await page.getByRole('button', { name: 'Anwenden' }).click();
  const meldung = page.getByRole('status');

  await expect(meldung).toHaveText('Ungültiger Rabattcode.');
});
