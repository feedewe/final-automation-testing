import { test, expect } from '@playwright/test';

test.describe('Smoke Testing - Practice Software Testing', () => {
  test('TC-AUT-01 - La página principal carga correctamente', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('body')).toBeVisible();
    await expect(page).toHaveURL(/practicesoftwaretesting/);
  });

  test('TC-AUT-02 - El buscador de productos está visible', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByPlaceholder(/Search/i)).toBeVisible({ timeout: 10000 });
  });
});
