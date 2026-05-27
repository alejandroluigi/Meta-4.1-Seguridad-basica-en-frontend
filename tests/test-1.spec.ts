import { test, expect } from '@playwright/test';

test('login usuario', async ({ page }) => {

  await page.goto('https://localhost:3000/login');

  await page.getByLabel('Email').fill(
    'alejandro.lopez@uabc.edu.mx'
  );

  await page.getByLabel('Password').fill(
    'Luig100'
  );

  await page.getByRole('button', {
    name:'Ingresar'
  }).click();

  // esperar dashboard
  await page.waitForURL(
    'https://localhost:3000/dashboard'
  );

  // validar que cargó
  await expect(page).toHaveURL(
    /dashboard/
  );
});