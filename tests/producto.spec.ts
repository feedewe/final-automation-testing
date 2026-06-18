import { test, expect } from '@playwright/test';

test.describe('Detalle de producto', () => {
  test('TC-AUT-05 - Acceder al detalle de un producto desde la home', async ({ page }) => {
    await page.goto('/');

    const firstProduct = page.locator('.card').first();
    await expect(firstProduct).toBeVisible({ timeout: 15000 });

    await firstProduct.click();

    await expect(page.locator('body')).toContainText(/Add to cart|Quantity|Description|Price/i, {
      timeout: 10000,
    });
  });
});
