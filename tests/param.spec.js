// // param.spec.js
// import { test, expect } from '@playwright/test';
// import { qase } from 'playwright-qase-reporter';

// test.describe('Compra en swag Labs', () => {
// const testData = [

// { urlPath: 'https://www.saucedemo.com/'},

// ];

// testData.forEach(({ urlPath, expectedTitle }) => {
// test(`Compra en Swag Labs`, async ({ page }) => {
// qase.id(6);
// qase.title("Compra en Swag Labs");
// qase.fields({
// 'severity': 'normal',
// 'priority': 'medium',
// 'layer': 'e2e',
// 'description': 'Yo, como usuario de la tienda, quiero ser capaz de realizar una compra a través de un carrito de compras e incluir mis datos de envío, para asegurar recibir mi pedido en tiempo y forma.',
// 'preconditions': 'Client is connected to the internet',
// });
// qase.parameters({
// 'URL Path': urlPath,
// });

//   await page.goto('https://www.saucedemo.com/');
  
//   await page.locator('[data-test="username"]').fill('standard_user');
//   await page.locator('[data-test="password"]').fill('secret_sauce');
//   await page.locator('[data-test="login-button"]').click();
//   await expect(page.locator('[data-test="item-4-title-link"] [data-test="inventory-item-name"]')).toContainText('Sauce Labs Backpack');
//   await page.getByText('carry.allTheThings() with the').click();
//   await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
//   await page.locator('[data-test="shopping-cart-link"]').click();
//   await expect(page.locator('[data-test="inventory-item-name"]')).toContainText('Sauce Labs Backpack');
//   await page.locator('[data-test="inventory-item-price"]').click();
//   await expect(page.locator('[data-test="inventory-item-price"]')).toContainText('$29.99');
//   await page.locator('[data-test="checkout"]').click();
//   await page.locator('[data-test="firstName"]').click();
//   await page.locator('[data-test="firstName"]').fill('Juan ');
//   await page.locator('[data-test="lastName"]').click();
//   await page.locator('[data-test="lastName"]').fill('Perez');
//   await page.locator('[data-test="postalCode"]').click();
//   await page.locator('[data-test="postalCode"]').fill('00000');
//   await page.locator('[data-test="continue"]').click();
//   await expect(page.locator('[data-test="inventory-item-name"]')).toContainText('Sauce Labs Backpack');
//   await expect(page.locator('[data-test="inventory-item-price"]')).toContainText('$29.99');
//   await page.locator('[data-test="finish"]').click();
//   await expect(page.locator('[data-test="complete-header"]')).toContainText('Thank you for your order!');

// });
// });

// });



