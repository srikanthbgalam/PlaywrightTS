import { expect, type Locator } from '@playwright/test';

expect.extend({
  /**
   * Checks whether an element is displayed.
   */
  async toBeDisplayed(locator: Locator) {
    const pass = await locator.isVisible();

    return {
      pass,
      message: () =>
        pass
          ? 'Expected element not to be displayed'
          : 'Expected element to be displayed',
    };
  },
});

declare module '@playwright/test' {
  interface Matchers<R> {
    toBeDisplayed(): R;
  }
}
