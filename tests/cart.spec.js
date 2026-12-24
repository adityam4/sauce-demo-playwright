import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { ProductsPage } from '../pages/ProductsPage.js';
import { CartPage } from '../pages/CartPage.js';

test('Verify adding a product to the cart', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);

  await loginPage.open();
  await loginPage.login(process.env.SAUCE_USERNAME, process.env.SAUCE_PASSWORD);

  await productsPage.addBackpackToCart();
  await expect(productsPage.cartBadge).toHaveText('1');
  await productsPage.openCart();

  await expect(cartPage.getProduct('Sauce Labs Backpack')).toBeVisible();
});