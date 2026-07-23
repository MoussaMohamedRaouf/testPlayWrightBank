import { expect, test } from '@playwright/test';
import BankLoginPage from '../pages/bank-login-page';
import { bankUsers } from '../test-data/bank-users';

test.describe('QA Playground bank login', () => {
  test.describe.configure({ mode: 'parallel' });

  test('shows the login form', async ({ page }) => {
    const loginPage = new BankLoginPage(page);

    await test.step('open login page', async () => {
      await loginPage.goto();
    });

    await test.step('assert the visible login controls', async () => {
      await expect(loginPage.usernameInput).toBeVisible();
      await expect(loginPage.passwordInput).toBeVisible();
      await expect(loginPage.signInButton).toBeVisible();
      await expect(loginPage.forgotPasswordLink).toBeVisible();
    });
  });

  test('logs in successfully with a valid user', async ({ page }) => {
    const loginPage = new BankLoginPage(page);

    await test.step('open login page', async () => {
      await loginPage.goto();
    });

    await test.step('sign in with a valid account', async () => {
      await loginPage.loginAs(bankUsers.standard.username, bankUsers.standard.password);
    });

    await test.step('verify the dashboard is reachable', async () => {
      await expect(page).not.toHaveURL(/\/bank\/login$/);
      await expect(page.locator('body')).toContainText(/balance|account|dashboard|welcome/i);
    });
  });

  test('shows a suspended account error for a locked user', async ({ page }) => {
    const loginPage = new BankLoginPage(page);

    await test.step('open login page', async () => {
      await loginPage.goto();
    });

    await test.step('sign in with the locked account', async () => {
      await loginPage.loginAs(bankUsers.locked.username, bankUsers.locked.password);
    });

    await test.step('assert the account suspension message', async () => {
      await expect(page).toHaveURL(/\/bank\/login$/);
      await expect(loginPage.accountStatusMessage).toBeVisible();
    });
  });

  test('navigates to the forgot password page', async ({ page }) => {
    const loginPage = new BankLoginPage(page);

    await test.step('open login page', async () => {
      await loginPage.goto();
    });

    await test.step('open forgot password flow', async () => {
      await loginPage.gotoForgotPassword();
    });

    await test.step('assert the reset password page', async () => {
      await expect(loginPage.resetPasswordHeading).toBeVisible();
      await expect(loginPage.backToSignInLink).toBeVisible();
    });
  });

  test('shows a validation error when the username is empty', async ({ page }) => {
    const loginPage = new BankLoginPage(page);

    await test.step('open login page', async () => {
      await loginPage.goto();
    });

    await test.step('submit an empty username', async () => {
      await loginPage.loginAs('', bankUsers.standard.password);
    });

    await test.step('assert the empty username validation message', async () => {
      await expect(page).toHaveURL(/\/bank\/login$/);
      await expect(loginPage.usernameRequiredMessage).toBeVisible();
    });
  });

  test('shows a validation error when the password is empty', async ({ page }) => {
    const loginPage = new BankLoginPage(page);

    await test.step('open login page', async () => {
      await loginPage.goto();
    });

    await test.step('submit an empty password', async () => {
      await loginPage.loginAs(bankUsers.standard.username, '');
    });

    await test.step('assert the empty password validation message', async () => {
      await expect(page).toHaveURL(/\/bank\/login$/);
      await expect(loginPage.passwordRequiredMessage).toBeVisible();
    });
  });

  test('shows a validation error for wrong credentials', async ({ page }) => {
    const loginPage = new BankLoginPage(page);

    await test.step('open login page', async () => {
      await loginPage.goto();
    });

    await test.step('submit wrong credentials', async () => {
      await loginPage.loginAs(bankUsers.standard.username, 'wrong-password');
    });

    await test.step('assert the invalid credentials message', async () => {
      await expect(page).toHaveURL(/\/bank\/login$/);
      await expect(loginPage.invalidCredentialsMessage).toBeVisible();
    });
  });
});
