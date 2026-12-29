import { test, expect } from '@fixtures/api-fixtures';

test.describe('Flight API', () => {
  test('should return a successful health response', async ({ apiContext }) => {
    const response = await apiContext.get('/health');

    expect(response.status()).toBe(200);

    const body: unknown = await response.json();

    expect(body).toBeDefined();
  });
});
