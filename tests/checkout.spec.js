import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';
import { ProductsPage } from '../pages/ProductsPage.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';

test('Verify successful checkout', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  await loginPage.open();
  await loginPage.login(process.env.SAUCE_USERNAME, process.env.SAUCE_PASSWORD);
  await productsPage.addBackpackToCart();
  await productsPage.openCart();
  await cartPage.startCheckout();

  await checkoutPage.enterCustomerDetails('Alex', 'Tester', '12345');
  await expect(checkoutPage.getProduct('Sauce Labs Backpack')).toBeVisible();
  await checkoutPage.finishCheckout();
  await expect(checkoutPage.orderConfirmation).toBeVisible();
});