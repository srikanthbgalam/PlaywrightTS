import { type Page } from '@playwright/test';

/**
 * Registers handlers for unexpected promotional overlays.
 */
export async function registerPopupHandlers(page: Page): Promise<void> {
  const promotionalOverlay = page.getByTestId('promotional-modal');

  await page.addLocatorHandler(
    promotionalOverlay,
    async (overlay) => {
      const closeButton = overlay.getByRole('button', {
        name: /close|not now|dismiss/i,
      });

      if (await closeButton.isVisible()) {
        await closeButton.click();
      }
    },
    {
      times: 5,
    },
  );
}
