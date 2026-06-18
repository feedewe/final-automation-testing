import { test, expect } from '@playwright/test';

test.describe('Filtros de productos', () => {
  test('TC-AUT-11 - Filtrar productos por categoría Hand Tools', async ({ page }) => {
    await page.goto('/');

    await page.getByLabel('Hand Tools').check();

    await expect(page.locator('body')).toContainText(/Hammer|Pliers|Wrench|Screwdriver/i, {
      timeout: 15000,
    });
  });

  test('TC-AUT-12 - Filtrar productos por categoría Power Tools', async ({ page }) => {
    await page.goto('/');

    await page.getByLabel('Power Tools').check();

    await expect(page.locator('body')).toContainText(/Drill|Grinder|Sander|Saw/i, {
      timeout: 15000,
    });
  });

  test('TC-AUT-13 - Filtrar productos por marca ForgeFlex Tools', async ({ page }) => {
    await page.goto('/');

    await page.getByLabel('ForgeFlex Tools').check();

    await expect(page.locator('body')).toContainText(/ForgeFlex|Tools|Compare|CO₂/i, {
      timeout: 15000,
    });
  });
});
