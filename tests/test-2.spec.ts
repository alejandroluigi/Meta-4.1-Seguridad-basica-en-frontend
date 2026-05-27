import { test, expect } from '@playwright/test';

test('admin CRUD usuarios', async ({ page }) => {

  await page.goto('https://localhost:3000/login');

  // LOGIN
  await page.getByLabel('Email').fill(
    'alejandro.lopez@uabc.edu.mx'
  );

  await page.getByLabel('Password').fill(
    'Luig100'
  );

  await page.getByRole('button', {
    name:'Ingresar'
  }).click();

  await page.waitForURL(
    '**/dashboard'
  );

  // abrir menú admin
  await page.locator('.v-card')
  .filter({ hasText: '👥 Usuarios' })
  .getByRole('button', { name: 'Abrir' })
  .click();

  // validar pantalla
  await expect(
    page.getByText('👥 Usuarios')
  ).toBeVisible();

  // CREAR USUARIO
  await page.getByRole('button', {
    name:'Crear Usuario'
  }).click();

  await page.getByLabel('Nombre').fill(
    'Jose'
  );

  await page.getByLabel('Email').fill(
    'jose.olguin@uabc.edu.mx'
  );

  await page.getByLabel('Password').fill(
    '12345'
  );

  await page.getByRole('button', {
    name:'Guardar'
  }).click();

  // esperar que aparezca
  await expect(
    page.getByText('jose.olguin@uabc.edu.mx')
  ).toBeVisible();

  // DESACTIVAR
  await page.getByRole('button', {
    name:'Desactivar'
  }).last().click();

  await page.getByRole('button', {
    name: 'Desactivar'
  }).first().click();

  // ACTIVAR
  await page.getByRole('button', {
    name:'Activar'
  }).last().click();

  // ELIMINAR
  await page.getByRole('button', {
    name:'Eliminar'
  }).last().click();

});