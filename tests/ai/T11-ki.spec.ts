import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('./');
  await page.getByRole('button', { name: 'Zurücksetzen' }).click();
});

// Für die Live-Demo den Platzhalter durch den ausgewählten Testblock ersetzen.
test('T11 · Preis aufsteigend', async ({ page }) => {
  await page.getByLabel('Sortierung').selectOption({ label: 'Preis aufsteigend' });
  await expect(page.locator('.product h2').first()).toHaveText('Zitronensaft');
});
