import { test, expect } from '@playwright/test';

test.describe('Navegación principal', () => {
  test('TC-AUT-17 - Navegar a Home desde el menú', async ({ page }) => {
    await page.goto('/contact');

    await page.getByRole('link', { name: /^Home$/i }).click();

    await expect(page).toHaveURL(/practicesoftwaretesting/);
    await expect(page.getByPlaceholder(/Search/i)).toBeVisible({ timeout: 10000 });
  });

  test('TC-AUT-18 - Navegar a Sign in desde el menú', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('link', { name: /Sign in/i }).click();

    await expect(page).toHaveURL(/auth\/login/);
    await expect(page.locator('body')).toContainText(/Login|Email|Password/i, {
      timeout: 10000,
    });
  });
});
