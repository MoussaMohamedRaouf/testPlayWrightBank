import { type Locator, type Page, expect } from '@playwright/test';

export class SidebarPage {
  readonly page: Page;
  readonly sidebarNavigation: Locator;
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

  constructor(page: Page) {
    this.page = page;
    this.sidebarNavigation = page.getByTestId('bank-sidebar');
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
  }

  async assertSidebarNavigationVisible() {
    await expect(this.sidebarNavigation).toBeVisible();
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
  }

  async navigateToSidebarItem(linkName: string) {
    const linkMap: Record<string, Locator> = {
      Dashboard: this.dashboardLink,
      Accounts: this.accountsLink,
      Transfer: this.transferLink,
      'Send Money': this.sendMoneyLink,
      'Bill Pay': this.billPayLink,
      Transactions: this.transactionsLink,
      'Apply Loan': this.applyLoanLink,
      Notifications: this.notificationsLink,
      Profile: this.profileLink,
      'Test Cases': this.testCasesLink,
    };

    const targetLink = linkMap[linkName];
    if (!targetLink) {
      throw new Error(`No sidebar link defined for: ${linkName}`);
    }

    await targetLink.click();
  }
}

export default SidebarPage;
