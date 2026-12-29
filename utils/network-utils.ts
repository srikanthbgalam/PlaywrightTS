import type { Page } from '@playwright/test';

/**
 * Mocks a flight search API response.
 *
 * This endpoint and payload are illustrative.
 * Replace them with an approved test contract.
 */
export async function mockFlightSearch(page: Page): Promise<void> {
  await page.route('**/api/search/flights', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        status: 'SUCCESS',
        flights: [
          {
            id: 'FL001',
            airline: 'Test Airlines',
            price: 5500,
            currency: 'INR',
          },
        ],
      }),
    });
  });
}
