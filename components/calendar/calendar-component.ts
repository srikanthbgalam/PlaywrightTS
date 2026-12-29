import { expect, type Locator, type Page } from '@playwright/test';

/**
 * Encapsulates reusable calendar interactions.
 */
export class CalendarComponent {
  private readonly page: Page;

  private readonly calendar: Locator;

  constructor(page: Page) {
    this.page = page;
    this.calendar = page.locator('.DayPicker');
  }

  /**
   * Selects a date using the calendar's accessible day label.
   *
   * The label must match the application's actual DOM.
   */
  async selectDate(accessibleDateName: string): Promise<void> {
    const date = this.page.getByRole('button', {
      name: accessibleDateName,
      exact: true,
    });

    await expect(this.calendar).toBeVisible();
    await expect(date).toBeVisible();
    await date.click();
  }

  /**
   * Returns the calendar locator.
   */
  getCalendar(): Locator {
    return this.calendar;
  }
}
