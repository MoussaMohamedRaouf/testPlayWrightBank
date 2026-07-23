import { type Locator, type Page, expect } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly dashboardLink: Locator;
  readonly accountsLink: Locator;
  readonly transferLink: Locator;
  readonly sendMoneyLink: Locator;
  readonly billPayLink: Locator;
  readonly transactionsLink: Locator;
  readonly applyLoanLink: Locator;
  readonly notificationsLink: Locator;
  readonly profileLink: Locator;
  readonly testCasesLink: Locator;
  readonly welcomeMessage: Locator;
  readonly statCards: Locator;
  readonly transferMoneyCard: Locator;
  readonly sendMoneyCard: Locator;
  readonly payBillCard: Locator;
  readonly applyLoanCard: Locator;
  readonly transactionsCard: Locator;
  readonly recentTransactionsSection: Locator;
  readonly recentTransactionsTable: Locator;
  readonly logoutButton: Locator;
  readonly viewAllButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.dashboardLink = page.getByTestId('sidebar-link-dashboard');
    this.accountsLink = page.getByTestId('sidebar-link-accounts');
    this.transferLink = page.getByTestId('sidebar-link-transfer');
    this.sendMoneyLink = page.getByTestId('sidebar-link-send-money');
    this.billPayLink = page.getByTestId('sidebar-link-bill-pay');
    this.transactionsLink = page.getByTestId('sidebar-link-transactions');
    this.applyLoanLink = page.getByTestId('sidebar-link-apply-loan');
    this.notificationsLink = page.getByTestId('sidebar-link-notifications');
    this.profileLink = page.getByTestId('sidebar-link-profile');
    this.testCasesLink = page.getByTestId('sidebar-link-test-cases');
    this.welcomeMessage = page.getByTestId('dashboard-welcome-message');
    this.statCards = page.getByTestId('dashboard-stat-cards');
    this.transferMoneyCard = page.getByTestId('quick-action-transfer');
    this.sendMoneyCard = page.getByTestId('quick-action-send-money');
    this.payBillCard = page.getByTestId('quick-action-bill-pay');
    this.applyLoanCard = page.getByTestId('quick-action-apply-loan');
    this.transactionsCard = page.getByTestId('quick-action-transactions');
    this.recentTransactionsSection = page.getByTestId('recent-transactions-section');
    this.recentTransactionsTable = page.getByTestId('recent-transactions-table');
    this.logoutButton = page.getByTestId('topbar-logout-btn');
    this.viewAllButton = page.getByTestId('view-all-transactions-btn');
  }

  async assertDashboardLoaded() {
    await expect(this.page).toHaveURL(/\/bank\/dashboard$/);
    await expect(this.dashboardLink).toBeVisible();
    await expect(this.accountsLink).toBeVisible();
    await expect(this.transferLink).toBeVisible();
    await expect(this.sendMoneyLink).toBeVisible();
    await expect(this.billPayLink).toBeVisible();
    await expect(this.transactionsLink).toBeVisible();
    await expect(this.applyLoanLink).toBeVisible();
    await expect(this.notificationsLink).toBeVisible();
    await expect(this.profileLink).toBeVisible();
    await expect(this.testCasesLink).toBeVisible();
    await expect(this.welcomeMessage).toBeVisible();
    await expect(this.statCards).toBeVisible();
  }

  async assertDashboardCardsVisible() {
    await expect(this.transferMoneyCard).toBeVisible();
    await expect(this.sendMoneyCard).toBeVisible();
    await expect(this.payBillCard).toBeVisible();
    await expect(this.applyLoanCard).toBeVisible();
    await expect(this.transactionsCard).toBeVisible();
    await expect(this.recentTransactionsSection).toBeVisible();
    await expect(this.recentTransactionsTable).toBeVisible();
  }

  async assertHeaderControlsVisible() {
    await expect(this.logoutButton).toBeVisible();
    await expect(this.viewAllButton).toBeVisible();
  }
}

export default DashboardPage;
