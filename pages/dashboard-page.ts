import { type Locator, type Page, expect } from '@playwright/test';

export class DashboardPage {
  readonly page: Page;
  readonly welcomeMessage: Locator;
  readonly statCards: Locator;
  readonly transferMoneyCard: Locator;
  readonly sendMoneyCard: Locator;
  readonly payBillCard: Locator;
  readonly applyLoanCard: Locator;
  readonly transactionsCard: Locator;
  readonly recentTransactionsSection: Locator;
  readonly recentTransactionsTable: Locator;
  readonly viewAllButton: Locator;
  readonly footerFeedbackButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.welcomeMessage = page.getByTestId('dashboard-welcome-message');
    this.statCards = page.getByTestId('dashboard-stat-cards');
    this.transferMoneyCard = page.getByTestId('quick-action-transfer');
    this.sendMoneyCard = page.getByTestId('quick-action-send-money');
    this.payBillCard = page.getByTestId('quick-action-bill-pay');
    this.applyLoanCard = page.getByTestId('quick-action-apply-loan');
    this.transactionsCard = page.getByTestId('quick-action-transactions');
    this.recentTransactionsSection = page.getByTestId('recent-transactions-section');
    this.recentTransactionsTable = page.getByTestId('recent-transactions-table');
    this.viewAllButton = page.getByTestId('view-all-transactions-btn');
    this.footerFeedbackButton = page.getByTestId('feedback-widget-button');
  }

  async assertDashboardLoaded() {
    await expect(this.page).toHaveURL(/\/bank\/dashboard$/);
    await expect(this.welcomeMessage).toBeVisible();
    await expect(this.statCards).toBeVisible();
  }

  async assertFooterControlsVisible() {
    await expect(this.footerFeedbackButton).toBeVisible();
  }

  async assertPageHeading(heading: RegExp) {
    await expect(this.page.getByRole('heading', { name: heading })).toBeVisible();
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
    await expect(this.viewAllButton).toBeVisible();
  }
}

export default DashboardPage;
