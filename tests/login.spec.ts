import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { SecureAreaPage } from '../src/pages/SecureAreaPage';
import { users } from '../src/data/testData';

test.describe('Login', () => {
  let loginPage: LoginPage;
  let secureAreaPage: SecureAreaPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    secureAreaPage = new SecureAreaPage(page);
    await loginPage.open();
  });

  test('valid user reaches the secure area @smoke', async ({ page }) => {
    await loginPage.login(users.valid.username, users.valid.password);
    await expect(page).toHaveURL(/secure/);
    await expect(secureAreaPage.heading).toContainText('Secure Area');
    await expect(secureAreaPage.flashMessage).toContainText('You logged into a secure area!');
  });

  test('wrong password shows an error', async () => {
    await loginPage.login(users.invalidPassword.username, users.invalidPassword.password);
    await expect(loginPage.flashMessage).toContainText('Your password is invalid!');
  });

  test('unknown username shows an error', async () => {
    await loginPage.login(users.unknown.username, users.unknown.password);
    await expect(loginPage.flashMessage).toContainText('Your username is invalid!');
  });

  test('logout returns to the login page @smoke', async ({ page }) => {
    await loginPage.login(users.valid.username, users.valid.password);
    await secureAreaPage.logout();
    await expect(page).toHaveURL(/login/);
    await expect(loginPage.flashMessage).toContainText('You logged out of the secure area!');
  });
});
