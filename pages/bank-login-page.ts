import { type Locator, type Page, expect } from '@playwright/test';

export class BankLoginPage {
  readonly page: Page;
  readonly loginPage: Locator;
  readonly loginForm: Locator;
  readonly usernameInput: Locator;
  readonly passwordInput: Locator;
  readonly signInButton: Locator;
  readonly forgotPasswordLink: Locator;
  readonly backToSignInLink: Locator;
  readonly accountStatusMessage: Locator;
  readonly resetPasswordHeading: Locator;
  readonly usernameRequiredMessage: Locator;
  readonly passwordRequiredMessage: Locator;
  readonly invalidCredentialsMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.loginPage = page.getByTestId('bank-login-page');
    this.loginForm = page.getByTestId('login-form');
    this.usernameInput = page.getByTestId('login-username-input');
    this.passwordInput = page.getByTestId('login-password-input');
    this.signInButton = page.getByTestId('login-submit-btn');
    this.forgotPasswordLink = page.getByTestId('forgot-password-link');
    this.backToSignInLink = page.getByRole('link', { name: 'Back to Sign In' });
    this.accountStatusMessage = page.getByText('Your account has been suspended. Please contact support.');
    this.resetPasswordHeading = page.getByText('Reset your password', { exact: true });
    this.usernameRequiredMessage = page.getByText('Please enter your username.');
    this.passwordRequiredMessage = page.getByText('Please enter your password.');
    this.invalidCredentialsMessage = page.getByText('The username or password you entered is incorrect.');
  }

  async goto() {
    await this.page.goto('/bank/login');
    await expect(this.page).toHaveURL(/\/bank\/login$/);
    await expect(this.loginPage).toBeVisible();
    await expect(this.loginForm).toBeVisible();
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.signInButton).toBeVisible();
  }

  async gotoForgotPassword() {
    await this.forgotPasswordLink.click();
    await expect(this.page).toHaveURL(/\/bank\/forgot-password$/);
  }

  async loginAs(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
  }
}

export default BankLoginPage;
