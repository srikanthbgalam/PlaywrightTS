import { expect, type Locator, type Page } from '@playwright/test';

/**
 * Provides reusable modal operations.
 */
export class ModalComponent {
  private readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Dismisses a visible modal using its accessible close button.
   */
  async dismiss(modal: Locator, closeButtonName: string): Promise<void> {
    if (await modal.isVisible()) {
      await modal
        .getByRole('button', {
          name: closeButtonName,
        })
        .click();

      await expect(modal).toBeHidden();
    }
  }
}
