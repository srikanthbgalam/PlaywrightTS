import { test as base, expect } from '@playwright/test';

import { FlightPage } from '@pages/flights/flight-page';
import { HotelPage } from '@pages/hotels/hotel-page';
import { NavigationComponent } from '@components/navigation/navigation-component';

import { registerPopupHandlers } from './popup-handlers';

/**
 * Defines dependencies available to every test.
 */
interface TestFixtures {
  flightPage: FlightPage;
  hotelPage: HotelPage;
  navigation: NavigationComponent;
}

/**
 * Creates reusable application fixtures.
 */
export const test = base.extend<TestFixtures>({
  /**
   * Injects the Flight Page Object.
   */
  flightPage: async ({ page }, use) => {
    await registerPopupHandlers(page);

    const flightPage = new FlightPage(page);

    await use(flightPage);
  },

  /**
   * Injects the Hotel Page Object.
   */
  hotelPage: async ({ page }, use) => {
    const hotelPage = new HotelPage(page);

    await use(hotelPage);
  },

  /**
   * Injects the navigation component.
   */
  navigation: async ({ page }, use) => {
    const navigation = new NavigationComponent(page);

    await use(navigation);
  },
});

export { expect };
