import { Page, Locator, expect } from '@playwright/test';

export class TestcasesPage {
  readonly page: Page;
  readonly pageHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.pageHeading = page.getByRole('heading', { name: 'Test Cases' }).nth(0);
  }

  async verifyTestCasesPageLoaded() {
    await expect(this.page).toHaveURL(/.*test_cases/);
    await expect(this.pageHeading).toBeVisible();
  }
}