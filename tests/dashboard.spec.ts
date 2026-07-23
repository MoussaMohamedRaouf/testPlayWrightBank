import { test } from '@playwright/test';
import BankLoginPage from '../pages/bank-login-page';
import DashboardPage from '../pages/dashboard-page';

test.describe('QA Playground dashboard', () => {
  test('shows the dashboard page with all expected elements after login', async ({ page }) => {
    const loginPage = new BankLoginPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginPage.goto();
    await loginPage.loginAs('standard_user', 'bank_sauce');

    await dashboardPage.assertDashboardLoaded();
    await dashboardPage.assertDashboardCardsVisible();
    await dashboardPage.assertHeaderControlsVisible();
  });
});
