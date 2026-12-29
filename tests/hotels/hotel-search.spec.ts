import { test } from '@fixtures/test-fixtures';

import type { HotelSearchData } from '../../types/hotel.types';

test.describe('Hotel Search', () => {
  test('should search for hotels in Bengaluru', async ({ page, hotelPage }) => {
    const hotelData: HotelSearchData = {
      destination: 'Bengaluru',

      checkInDate: '15 Jan 2027',

      checkOutDate: '17 Jan 2027',

      adults: 2,

      rooms: 1,
    };

    await page.goto('/');

    // await hotelPage.navigation.openHotels();

    await hotelPage.searchHotels(hotelData);

    await hotelPage.verifyHotelResults();
  });
});
