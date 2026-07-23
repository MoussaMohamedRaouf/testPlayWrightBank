import { expect, test } from '@playwright/test';
import BankLoginPage from '../pages/bank-login-page';
import { bankUsers } from '../test-data/bank-users';

test.describe('QA Playground bank login', () => {
  test('shows the login form', async ({ page }) => {
    const loginPage = new BankLoginPage(page);

    await loginPage.goto();

    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.signInButton).toBeVisible();
    await expect(loginPage.forgotPasswordLink).toBeVisible();
  });

  test('logs in successfully with a valid user', async ({ page }) => {
    const loginPage = new BankLoginPage(page);

    await loginPage.goto();
    await loginPage.loginAs(bankUsers.standard.username, bankUsers.standard.password);

    await expect(page).not.toHaveURL(/\/bank\/login$/);
    await expect(page.locator('body')).toContainText(/balance|account|dashboard|welcome/i);
  });

  test('shows a suspended account error for a locked user', async ({ page }) => {
    const loginPage = new BankLoginPage(page);

    await loginPage.goto();
    await loginPage.loginAs(bankUsers.locked.username, bankUsers.locked.password);

    await expect(page).toHaveURL(/\/bank\/login$/);
    await expect(loginPage.accountStatusMessage).toBeVisible();
  });

  test('navigates to the forgot password page', async ({ page }) => {
    const loginPage = new BankLoginPage(page);

    await loginPage.goto();
    await loginPage.gotoForgotPassword();

    await expect(loginPage.resetPasswordHeading).toBeVisible();
    await expect(loginPage.backToSignInLink).toBeVisible();
  });

  test('shows a validation error when the username is empty', async ({ page }) => {
    const loginPage = new BankLoginPage(page);

    await loginPage.goto();
    await loginPage.loginAs('', 'bank_sauce');

    await expect(page).toHaveURL(/\/bank\/login$/);
    await expect(loginPage.usernameRequiredMessage).toBeVisible();
  });

  test('shows a validation error when the password is empty', async ({ page }) => {
    const loginPage = new BankLoginPage(page);

    await loginPage.goto();
    await loginPage.loginAs('standard_user', '');

    await expect(page).toHaveURL(/\/bank\/login$/);
    await expect(loginPage.passwordRequiredMessage).toBeVisible();
  });

  test('shows a validation error for wrong credentials', async ({ page }) => {
    const loginPage = new BankLoginPage(page);

    await loginPage.goto();
    await loginPage.loginAs('standard_user', 'wrong-password');

    await expect(page).toHaveURL(/\/bank\/login$/);
    await expect(loginPage.invalidCredentialsMessage).toBeVisible();
  });
});
