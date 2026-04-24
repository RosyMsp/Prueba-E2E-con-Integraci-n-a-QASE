import { test, expect } from '@playwright/test';
import { qase } from 'playwright-qase-reporter';


test('Compra Swag Labs', async ({ page }) => {
  qase.id(6);
  await test.step(`Given el usuario entra a la página "https://www.saucedemo.com/"`, async () => {
    await page.goto('https://www.saucedemo.com/');
  });


  await test.step(`When el usuario ingresa el usuario "standard_user" y la contraseña "secret_sauce"`, async () => {
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
  });

  await test.step(`And el usuario da clic en el botón de login`, async () => {
      await page.locator('[data-test="login-button"]').click();
  });

  await test.step(`When el usuario selecciona el producto "Sauce Labs Backpack"`, async () => {
      await expect(page.locator('[data-test="item-4-title-link"] [data-test="inventory-item-name"]')).toContainText('Sauce Labs Backpack');
      await page.getByText('carry.allTheThings() with the').click();
      await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
      

  });

    await test.step(`And agrega el producto al carrito"`, async () => {
      await page.locator('[data-test="shopping-cart-link"]').click();  
  });

  
    await test.step(`Then el usuario visualiza el producto "Sauce Labs Backpack" en el carrito`, async () => {
      await expect(page.locator('[data-test="inventory-item-name"]')).toContainText('Sauce Labs Backpack');
      await page.locator('[data-test="inventory-item-price"]').click();
      await expect(page.locator('[data-test="inventory-item-price"]')).toContainText('$29.99'); 
  });

    await test.step(`When el usuario inicia el checkout`, async () => {
      await page.locator('[data-test="checkout"]').click();
  });

    await test.step(`And ingresa su nombre "Juan"`, async () => {
      await page.locator('[data-test="firstName"]').click();
      await page.locator('[data-test="firstName"]').fill('Juan ');
  });

    await test.step(`And ingresa su apellido "Perez"`, async () => {
      await page.locator('[data-test="lastName"]').click();
      await page.locator('[data-test="lastName"]').fill('Perez');
  });

    await test.step(`And ingresa su código postal "00000"`, async () => {
      await page.locator('[data-test="postalCode"]').click();
      await page.locator('[data-test="postalCode"]').fill('00000');
  });

    await test.step(`And continúa con la compra`, async () => {
      await page.locator('[data-test="continue"]').click();
  });

  await test.step(`Then el usuario visualiza el resumen del producto "Sauce Labs Backpack"`, async () => {
      await expect(page.locator('[data-test="inventory-item-name"]')).toContainText('Sauce Labs Backpack');
      await expect(page.locator('[data-test="inventory-item-price"]')).toContainText('$29.99');
  });


  await test.step(`Then el usuario finaliza la compra`, async () => {
      await page.locator('[data-test="finish"]').click();
      await expect(page.locator('[data-test="complete-header"]')).toContainText('Thank you for your order!');
  });
});