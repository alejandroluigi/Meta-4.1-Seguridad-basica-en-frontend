import { test, expect } from '@playwright/test';

test('usuario CRUD tags', async ({ page }) => {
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
  // ABRIR TAGS
  // =========================

  await page.locator('.v-card')
    .filter({ hasText: '🏷️ Tags' })
    .getByRole('button', { name: 'Abrir' })
    .click();

  // validar pantalla
  await expect(
    page.getByText('🏷️ Tags')
  ).toBeVisible();

  // =========================
  // CREAR TAG
  // =========================

  await page.getByRole('button', {
    name: 'Nuevo Tag'
  }).click();

  await page.getByLabel('Nombre').fill(
    'computacion'
  );

  await page.getByRole('button', {
    name: 'Guardar'
  }).click();

  // =========================
  // ABRIR TAREAS
  // =========================

  await page.goto(
    'https://localhost:3000/tareas'
  );

  // =========================
  // AGREGAR TAG A TAREA
  // =========================
  await page.getByRole('button', {
    name: 'Agregar tag'
  }).first().click();

  // esperar dialog
  await expect(
    page.getByText('Seleccionar tag')
  ).toBeVisible();

  await page.waitForTimeout(1000);

  // click agregar dentro dialog
  await page.locator('.v-dialog')
    .getByRole('button', {
      name: 'Agregar'
    })
    .nth(3).click({
      force: true
    });

  // =========================
  // VER PERSONAS
  // =========================

  await page.getByRole('button', {
    name: 'Ver persona'
  }).first().click();

  await expect(
    page.getByText('Persona relacionada')
  ).toBeVisible();

  // =========================
  // VER TAGS
  // =========================

  await page.getByRole('button', {
    name: 'Ver tags'
  }).first().click();

  await expect(
    page.getByText('Tags relacionados')
  ).toBeVisible();

});