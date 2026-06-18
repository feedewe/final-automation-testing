import { test, expect } from '@playwright/test';

test.describe('Carrito de compras', () => {
  test('TC-AUT-08 - Agregar producto al carrito', async ({ page }) => {
    await page.goto('/');

    const hammerProduct = page.getByRole('link', { name: /Hammer/i }).first();
    await expect(hammerProduct).toBeVisible({ timeout: 15000 });

    await hammerProduct.click();

    await expect(page.locator('body')).toContainText(/Add to cart|Description|Price/i, {
      timeout: 15000,
    });

    await page.locator('[data-test="add-to-cart"]').click();

    await expect(page.locator('body')).toContainText(/Product added|cart|shopping/i, {
      timeout: 15000,
    });
  });

  test('TC-AUT-09 - Ver carrito luego de agregar producto', async ({ page }) => {
    await page.goto('/');

    const hammerProduct = page.getByRole('link', { name: /Hammer/i }).first();
    await expect(hammerProduct).toBeVisible({ timeout: 15000 });

    await hammerProduct.click();

    await page.locator('[data-test="add-to-cart"]').click();

    await page.goto('/checkout');

    await expect(page.locator('body')).toContainText(/cart|checkout|quantity|price|total/i, {
      timeout: 15000,
    });
  });

  test('TC-AUT-10 - Acceder al carrito vacío', async ({ page }) => {
    await page.goto('/checkout');

    await expect(page.locator('body')).toContainText(/cart|checkout|empty|sign in|login/i, {
      timeout: 15000,
    });
  });
});
