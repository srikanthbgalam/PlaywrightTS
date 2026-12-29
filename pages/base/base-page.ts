import { expect, type Locator, type Page } from '@playwright/test';

/**
 * Provides common browser operations for application pages.
 */
export class BasePage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Navigates to a supplied URL.
   */
  async navigate(url: string): Promise<void> {
    await this.page.goto(url);
  }

  /**
   * Verifies that a locator is visible.
   */
  async verifyVisible(locator: Locator): Promise<void> {
    await expect(locator).toBeVisible();
  }

  /**
   * Clicks a supplied locator.
   */
  async click(locator: Locator): Promise<void> {
    await locator.click();
  }

  /**
   * Enters text into a supplied locator.
   */
  async enterText(locator: Locator, value: string): Promise<void> {
    await locator.fill(value);
  }
}
