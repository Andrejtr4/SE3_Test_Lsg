import { expect, test } from '@playwright/test';

test('T08 · Warenkorbzähler', async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'Zurücksetzen' }).click();

  const apfelsaft = page.getByTestId('product-1');
  const hinzufuegen = apfelsaft.getByRole('button', { name: 'Hinzufügen' });
  await hinzufuegen.click();
  const zaehler = page.locator('#cart-count');

  await hinzufuegen.click();
  await expect(zaehler).toHaveText('2');
});
