import { test, expect } from '@playwright/test';

test.describe('Búsqueda de productos', () => {
  test('TC-AUT-03 - Buscar un producto existente', async ({ page }) => {
    await page.goto('/');

    await page.getByPlaceholder(/Search/i).fill('hammer');
    await page.keyboard.press('Enter');

    await expect(page.locator('body')).toContainText(/hammer/i, {
      timeout: 10000,
    });
  });

  test('TC-AUT-04 - Buscar un producto inexistente', async ({ page }) => {
    await page.goto('/');

    await page.getByPlaceholder(/Search/i).fill('productoquenoexiste999');
    await page.keyboard.press('Enter');

    await expect(page.locator('body')).toContainText(/no|found|results|product|There are no products/i, {
      timeout: 10000,
    });
  });
});
