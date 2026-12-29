import {
  test as base,
  request,
  type APIRequestContext,
} from '@playwright/test';

import { environmentConfig } from '@config/environments';

/**
 * Provides an isolated API request context.
 */
interface ApiFixtures {
  apiContext: APIRequestContext;
}

export const test = base.extend<ApiFixtures>({
  apiContext: async (_fixtures, use) => {
    const context = await request.newContext({
      baseURL: environmentConfig.apiBaseUrl,

      extraHTTPHeaders: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
    });

    await use(context);

    await context.dispose();
  },
});

export { expect } from '@playwright/test';
