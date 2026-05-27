import { test, expect } from '@playwright/test';

test('busqueda por tags', async ({ page }) => {

  // =========================
  // LOGIN
  // =========================

  await page.goto('https://localhost:3000/login');

  await page.getByLabel('Email').fill(
    'omar.lopez@uabc.edu.mx'
  );

  await page.getByLabel('Password').fill(
    'Y05h1you'
  );

  await page.getByRole('button', {
    name: 'Ingresar'
  }).click();

  await page.waitForURL('**/dashboard');

  // =========================
  // ABRIR BUSQUEDAS
  // =========================

  await page.locator('.v-card')
    .filter({ hasText: '🔍 Búsquedas' })
    .getByRole('button', { name: 'Abrir' })
    .click();

  // validar pantalla
  await expect(
    page.getByText('🔍 Búsquedas')
  ).toBeVisible();

  // =========================
  // BUSCAR TAG
  // =========================

  await page.getByRole('combobox', {
    name: 'Tags'
  }).fill('computacion');

  await page.getByRole('button', {
    name: 'Buscar'
  }).click();

  // =========================
  // VALIDAR RESULTADOS
  // =========================

  await expect(
    page.getByText('computacion')
  ).toBeVisible();

});