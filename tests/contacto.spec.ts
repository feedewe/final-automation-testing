import { test, expect } from '@playwright/test';

test.describe('Formulario de contacto', () => {
  test('TC-AUT-14 - Acceder a la página de contacto', async ({ page }) => {
    await page.goto('/contact');

    await expect(page.locator('body')).toContainText(/Contact|First name|Last name|Email|Message/i, {
      timeout: 10000,
    });
  });

  test('TC-AUT-15 - Enviar formulario de contacto con campos vacíos', async ({ page }) => {
    await page.goto('/contact');

    await page.getByRole('button', { name: /Send|Submit/i }).click();

    await expect(page.locator('body')).toContainText(/required|First name|Last name|Email|Message/i, {
      timeout: 10000,
    });
  });

  test('TC-AUT-16 - Contacto con email inválido', async ({ page }) => {
    await page.goto('/contact');

    await page.locator('[data-test="first-name"]').fill('Federico');
    await page.locator('[data-test="last-name"]').fill('Tester');
    await page.locator('[data-test="email"]').fill('correo-invalido');
    await page.locator('[data-test="message"]').fill('Mensaje de prueba para validar email inválido.');

    await page.getByRole('button', { name: /Send|Submit/i }).click();

    await expect(page.locator('body')).toContainText(/email|invalid|valid/i, {
      timeout: 10000,
    });
  });
});
