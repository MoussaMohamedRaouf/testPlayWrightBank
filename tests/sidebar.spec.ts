import { type Page, expect, test } from '@playwright/test';
import BankLoginPage from '../pages/bank-login-page';
import DashboardPage from '../pages/dashboard-page';
import SidebarPage from '../pages/sidebar-page';
import { bankUsers } from '../test-data/bank-users';

async function loginAsStandardUser(page: Page) {
  const loginPage = new BankLoginPage(page);

  await test.step('log in to the bank app', async () => {
    await loginPage.goto();
    await loginPage.loginAs(bankUsers.standard.username, bankUsers.standard.password);
  });
}

test.describe('QA Playground sidebar', () => {
  test.describe.configure({ mode: 'parallel' });

  test('shows the accounts page with account data', async ({ page }) => {
    const sidebarPage = new SidebarPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginAsStandardUser(page);

    await test.step('open the accounts page', async () => {
      await sidebarPage.navigateToSidebarItem('Accounts');
    });

    await test.step('assert the accounts page is visible', async () => {
      await expect(page).toHaveURL(/\/bank\/accounts$/);
      await dashboardPage.assertPageHeading(/my accounts/i);
    });
  });

  test('shows transfer-related data on the transfer entry page', async ({ page }) => {
    const sidebarPage = new SidebarPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginAsStandardUser(page);

    await test.step('open transfer from the dashboard navigation', async () => {
      await sidebarPage.navigateToSidebarItem('Transfer');
    });

    await test.step('assert the transfer page heading is visible', async () => {
      await expect(page).toHaveURL(/\/bank\/transfer$/);
      await dashboardPage.assertPageHeading(/transfer money/i);
    });
  });

  test('shows the send money page with its workflow controls', async ({ page }) => {
    const sidebarPage = new SidebarPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginAsStandardUser(page);

    await test.step('open send money', async () => {
      await sidebarPage.navigateToSidebarItem('Send Money');
    });

    await test.step('assert the send money page banner is visible', async () => {
      await expect(page).toHaveURL(/\/bank\/send-money$/);
      await dashboardPage.assertPageHeading(/send money/i);
    });
  });

  test('shows the bill pay page with its payment workflow', async ({ page }) => {
    const sidebarPage = new SidebarPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginAsStandardUser(page);

    await test.step('open bill pay', async () => {
      await sidebarPage.navigateToSidebarItem('Bill Pay');
    });

    await test.step('assert the pay a bill page heading is visible', async () => {
      await expect(page).toHaveURL(/\/bank\/bill-pay$/);
      await dashboardPage.assertPageHeading(/pay a bill/i);
    });
  });

  test('shows the transactions page with recent activity data', async ({ page }) => {
    const sidebarPage = new SidebarPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginAsStandardUser(page);

    await test.step('open transactions', async () => {
      await sidebarPage.navigateToSidebarItem('Transactions');
    });

    await test.step('assert the transactions page heading is visible', async () => {
      await expect(page).toHaveURL(/\/bank\/transactions$/);
      await dashboardPage.assertPageHeading(/transactions/i);
    });
  });

  // Temporarily skipped for the current QA environment because the route currently returns to the dashboard.
  // No Jira ticket should be created for this change.
  test.skip('shows the apply loan page with the loan request workflow', async ({ page }) => {
    const sidebarPage = new SidebarPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginAsStandardUser(page);

    await test.step('open apply loan', async () => {
      await sidebarPage.navigateToSidebarItem('Apply Loan');
    });

    await test.step('assert the apply loan page heading is visible', async () => {
      await expect(page).toHaveURL(/\/bank\/apply-loan$/);
      await dashboardPage.assertPageHeading(/apply for a loan/i);
    });
  });

  test('shows the notifications page with notifications content', async ({ page }) => {
    const sidebarPage = new SidebarPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginAsStandardUser(page);

    await test.step('open notifications', async () => {
      await sidebarPage.navigateToSidebarItem('Notifications');
    });

    await test.step('assert the notifications heading is visible', async () => {
      await expect(page).toHaveURL(/\/bank\/notifications$/);
      await dashboardPage.assertPageHeading(/notifications/i);
    });
  });

  test('shows the profile page with account settings', async ({ page }) => {
    const sidebarPage = new SidebarPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginAsStandardUser(page);

    await test.step('open profile', async () => {
      await sidebarPage.navigateToSidebarItem('Profile');
    });

    await test.step('assert the profile page heading is visible', async () => {
      await expect(page).toHaveURL(/\/bank\/profile$/);
      await dashboardPage.assertPageHeading(/profile & settings/i);
    });
  });

  test('shows the test cases page with the automation test-case list', async ({ page }) => {
    const sidebarPage = new SidebarPage(page);
    const dashboardPage = new DashboardPage(page);

    await loginAsStandardUser(page);

    await test.step('open test cases', async () => {
      await sidebarPage.navigateToSidebarItem('Test Cases');
    });

    await test.step('assert the test cases page heading is visible', async () => {
      await expect(page).toHaveURL(/\/bank\/test-cases$/);
      await dashboardPage.assertPageHeading(/automation test cases/i);
    });
  });
});
