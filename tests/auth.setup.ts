import { test as setup, expect } from '@playwright/test';

import path from 'node:path';

const authFile = path.join(process.cwd(), 'playwright/.auth/user.json');

setup('authenticate user', async ({ page }) => {
  await page.goto('/');

  // Perform the approved login flow here.
  // Retrieve credentials from secure environment variables.
  // Do not hardcode usernames or passwords.

  await expect(page.getByTestId('authenticated-user-menu')).toBeVisible();

  await page.context().storageState({
    path: authFile,
  });
});
