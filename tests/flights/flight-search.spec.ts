import { test } from '@fixtures/test-fixtures';

import type { FlightSearchData } from '../../types/flight.types';

test.describe('Flight Search', () => {
  test('should search for flights between two cities', async ({
    page,
    flightPage,
  }) => {
    const flightData: FlightSearchData = {
      from: {
        name: 'Bengaluru',
        code: 'BLR',
      },

      to: {
        name: 'Delhi',
        code: 'DEL',
      },

      departureDate: '15 Jan 2027',

      adults: 1,
      children: 0,
      infants: 0,

      travelClass: 'Economy',
    };

    await page.goto('/');

    await flightPage.searchFlights(flightData);

    await flightPage.verifySearchResults();
  });
});
