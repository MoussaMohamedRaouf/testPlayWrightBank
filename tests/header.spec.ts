import { type Page, test } from '@playwright/test';
import BankLoginPage from '../pages/bank-login-page';
import HeaderPage from '../pages/header-page';
import { bankUsers } from '../test-data/bank-users';

async function loginAsStandardUser(page: Page) {
  const loginPage = new BankLoginPage(page);

  await test.step('log in to the bank app', async () => {
    await loginPage.goto();
    await loginPage.loginAs(bankUsers.standard.username, bankUsers.standard.password);
  });
}

test.describe('QA Playground header', () => {
  test.describe.configure({ mode: 'parallel' });

  test('shows the dashboard header as a separate page', async ({ page }) => {
    const headerPage = new HeaderPage(page);

    await loginAsStandardUser(page);

    await test.step('assert the header is visible', async () => {
      await headerPage.assertHeaderVisible();
      await headerPage.assertHeaderControlsVisible();
    });
  });
});
