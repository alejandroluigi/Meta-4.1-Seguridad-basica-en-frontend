import { test, expect } from '@playwright/test';

test('usuario CRUD tareas y tags', async ({ page }) => {

  // LOGIN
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

  // ABRIR TARJETAS DE TAREAS
  await page.locator('.v-card')
    .filter({ hasText: '📋 Mis tareas' })
    .getByRole('button', { name: 'Abrir' })
    .click();

  // VALIDAR PANTALLA
  await expect(
    page.getByText('📋 Mis tareas')
  ).toBeVisible();

  // =========================
  // CREAR TAREA 1
  // =========================

  await page.getByRole('button', {
    name: 'Nueva Tarea'
  }).click();

  await page.getByLabel('Título').fill(
    'Programar frontend'
  );

  await page.getByRole('button', {
    name: 'Guardar'
  }).click();

  await expect(
    page.getByText('Programar frontend')
  ).toBeVisible();

  // =========================
  // CREAR TAREA 2
  // =========================

  await page.getByRole('button', {
    name: 'Nueva Tarea'
  }).click();

  await page.getByLabel('Título').fill(
    'Programar backend'
  );

  await page.getByLabel('Completada').check();

  await page.getByRole('button', {
    name: 'Guardar'
  }).click();

  await expect(
    page.getByText('Programar backend')
  ).toBeVisible();

  // =========================
  // EDITAR TAREA
  // =========================

  const filaBackend = page.locator('tr', {
    hasText: 'Programar backend'
  });

  await filaBackend.getByRole('button', {
    name: 'Editar'
  }).click();

  await page.getByLabel('Completada').uncheck();

  await page.getByRole('button', {
    name: 'Guardar'
  }).click();

  // =========================
  // AGREGAR TAG
  // =========================

  // agregar tag a primera tarea
await page.getByRole('button', {
  name: 'Agregar tag'
}).first().click();

// esperar dialog
await expect(
  page.getByText('Seleccionar tag')
).toBeVisible();

// esperar animación
await page.waitForTimeout(1000);

// click agregar
await page.getByRole('button', {
  name: 'Agregar'
}).nth(4).click({
  force: true
});

// agregar tag a segunda tarea
await page.getByRole('button', {
  name: 'Agregar tag'
}).nth(1).click();

// esperar dialog
await expect(
  page.getByText('Seleccionar tag')
).toBeVisible();

await page.waitForTimeout(1000);

// click agregar
await page.getByRole('button', {
  name: 'Agregar'
}).nth(4).click({
  force: true
});

  // =========================
  // VER TAGS
  // =========================

  await filaBackend.getByRole('button', {
    name: 'Ver tags'
  }).click();

  await expect(
    page.getByText('Tags relacionados')
  ).toBeVisible();

  // =========================
  // VER PERSONA
  // =========================

  await filaBackend.getByRole('button', {
    name: 'Ver persona'
  }).click();

  await expect(
    page.getByText('Persona relacionada')
  ).toBeVisible();

  // =========================
  // ELIMINAR TAREA
  // =========================

  await filaBackend.getByRole('button', {
    name: 'Eliminar'
  }).click();
});