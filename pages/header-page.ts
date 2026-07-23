import { type Locator, type Page, expect } from '@playwright/test';

export class HeaderPage {
  readonly page: Page;
  readonly brandLink: Locator;
  readonly headerNotificationsLink: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.brandLink = page.getByTestId('bank-brand-link');
    this.headerNotificationsLink = page.getByTestId('nav-notifications-link');
    this.logoutButton = page.getByTestId('topbar-logout-btn');
  }

  async assertHeaderVisible() {
    await expect(this.brandLink).toBeVisible();
    await expect(this.headerNotificationsLink).toBeVisible();
  }

  async assertHeaderControlsVisible() {
    await expect(this.logoutButton).toBeVisible();
  }
}

export default HeaderPage;
