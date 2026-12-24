import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage.js';

test('Verify SauceDemo login page', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();

  await expect(page).toHaveTitle('Swag Labs');
  await expect(loginPage.username).toBeVisible();
  await expect(loginPage.password).toBeVisible();
  await expect(loginPage.loginButton).toBeVisible();
});

test('Verify successful login with valid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(process.env.SAUCE_USERNAME, process.env.SAUCE_PASSWORD);

  await expect(page).toHaveURL(/inventory\.html/);
  await expect(page.getByText('Products', { exact: true })).toBeVisible();
});

test('Verify login fails with an invalid password', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.open();
  await loginPage.login(process.env.SAUCE_USERNAME, 'invalid_password');

  await expect(page.getByText('Username and password do not match', { exact: false })).toBeVisible();
});