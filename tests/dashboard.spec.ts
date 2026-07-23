import { test, type Page } from '@playwright/test';
import BankLoginPage from '../pages/bank-login-page';
import DashboardPage from '../pages/dashboard-page';
import { bankUsers } from '../test-data/bank-users';

test.describe('QA Playground dashboard', () => {
  test.describe.configure({ mode: 'parallel' });

  async function loginAsStandardUser(page: Page) {
    const loginPage = new BankLoginPage(page);

    await test.step('log in to the bank app', async () => {
      await loginPage.goto();
      await loginPage.loginAs(bankUsers.standard.username, bankUsers.standard.password);
    });
  }

  test('shows the dashboard page with all expected elements after login', async ({ page }) => {
    const dashboardPage = new DashboardPage(page);

    await loginAsStandardUser(page);

    await test.step('assert the dashboard content is visible to the user', async () => {
      await dashboardPage.assertDashboardLoaded();
      await dashboardPage.assertDashboardCardsVisible();
      await dashboardPage.assertFooterControlsVisible();
    });
  });

});
