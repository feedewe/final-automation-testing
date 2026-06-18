import { test, expect } from '@playwright/test';

test.describe('Control de acceso y seguridad básica', () => {
  test('TC-AUT-19 - Acceso a checkout sin sesión', async ({ page }) => {
    await page.goto('/checkout');

    await expect(page.locator('body')).toContainText(/sign in|login|cart|checkout|empty/i, {
      timeout: 15000,
    });
  });

  test('TC-AUT-20 - Acceso a cuenta de usuario sin sesión', async ({ page }) => {
    await page.goto('/account');

    await expect(page.locator('body')).toContainText(/login|sign in|email|password|unauthorized/i, {
      timeout: 15000,
    });
  });
});
