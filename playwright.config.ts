import { defineConfig, devices } from '@playwright/test';

import { environmentConfig } from '@config/environments';

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,

  forbidOnly: Boolean(process.env.CI),

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 4 : undefined,

  timeout: 60_000,

  expect: {
    timeout: 10_000,
  },

  outputDir: 'test-results',

  reporter: [
    ['list'],

    [
      'html',
      {
        outputFolder: 'playwright-report',
        open: 'never',
      },
    ],

    [
      'allure-playwright',
      {
        resultsDir: 'allure-results',
      },
    ],

    ...(process.env.CI
      ? [['blob', { outputDir: 'blob-report' }] as const]
      : []),
  ],

  use: {
    baseURL: environmentConfig.baseUrl,

    headless: environmentConfig.headless,

    actionTimeout: 15_000,

    navigationTimeout: 30_000,

    trace: 'on-first-retry',

    screenshot: 'only-on-failure',

    video: 'retain-on-failure',

    viewport: {
      width: 1440,
      height: 900,
    },

    ignoreHTTPSErrors: false,
  },

  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },

    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
      },
    },

    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
      },
    },
  ],
});
