import { test, expect } from '@playwright/test';

test('admin busquedas', async ({ page }) => {

  // =========================
  // LOGIN ADMIN
  // =========================

  await page.goto(
    'https://localhost:3000/login'
  );

  await page.getByLabel('Email').fill(
    'alejandro.lopez@uabc.edu.mx'
  );

  await page.getByLabel('Password').fill(
    'Luig100'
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
  // BUSCAR TAREAS POR TAG
  // =========================

  await page.locator('input').nth(0)
    .fill('presentacion');

  await page.getByRole('button', {
    name: 'Buscar',
    exact: true
  }).click();

  // =========================
  // BUSCAR USUARIOS POR TAG
  // =========================

  await page.locator('input').nth(2)
    .fill('computacion');

  await page.getByRole('button', {
    name: 'Buscar usuarios'
  }).click();

  // =========================
  // BUSCAR TAGS POR USUARIO
  // =========================

  await page.locator('.v-select').nth(2).click();

  await page.locator('[role="listbox"]')
  .getByText('omar.lopez@uabc.edu.mx')
  .click();

  await page.getByRole('button', {
    name: 'Buscar tags'
  }).click();

  await expect(
    page.getByText('computacion')
  ).toBeVisible();

});