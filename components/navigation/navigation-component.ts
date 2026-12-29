import { type Page } from '@playwright/test';

/**
 * Encapsulates shared application navigation.
 */
export class NavigationComponent {
  constructor(private readonly page: Page) {}

  /**
   * Opens the flight search section.
   */
  async openFlights(): Promise<void> {
    const flightsLink = this.page.getByRole('link', {
      name: /flights/i,
    });

    await flightsLink.click();
  }

  /**
   * Opens the hotel search section.
   */
  async openHotels(): Promise<void> {
    const hotelsLink = this.page.getByRole('link', {
      name: /hotels/i,
    });

    await hotelsLink.click();
  }
}
