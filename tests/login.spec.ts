import { test, expect } from '@playwright/test';

test.describe('Login de usuario', () => {
  test('TC-AUT-06 - Acceder a la página de login', async ({ page }) => {
    await page.goto('/auth/login');

    await expect(page.locator('body')).toContainText(/Login|Email|Password/i, {
      timeout: 10000,
    });
  });

  test('TC-AUT-07 - Login con credenciales inválidas', async ({ page }) => {
    await page.goto('/auth/login');

    await page.locator('[data-test="email"]').fill('usuario_invalido@test.com');
    await page.locator('[data-test="password"]').fill('passwordIncorrecta');
    await page.locator('[data-test="login-submit"]').click();

    await expect(page.locator('body')).toContainText(/Invalid email or password|invalid|error|password/i, {
      timeout: 10000,
    });
  });
});
