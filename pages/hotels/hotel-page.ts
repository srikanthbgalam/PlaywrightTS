import { expect, type Locator, type Page } from '@playwright/test';

import { BasePage } from '@pages/base/base-page';
import { CalendarComponent } from '@components/calendar/calendar-component';
import type { HotelSearchData } from '../../types/hotel.types';

/**
 * Handles hotel search operations.
 */
export class HotelPage extends BasePage {
  private readonly destination: Locator;

  private readonly checkIn: Locator;

  private readonly checkOut: Locator;

  private readonly guestSelector: Locator;

  private readonly searchButton: Locator;

  private readonly calendar: CalendarComponent;

  constructor(page: Page) {
    super(page);

    this.destination = page.getByPlaceholder(/city|location|property/i);

    this.checkIn = page.getByText(/check-in/i);

    this.checkOut = page.getByText(/check-out/i);

    this.guestSelector = page.getByText(/rooms|guests/i);

    this.searchButton = page.getByRole('button', {
      name: /search/i,
    });

    this.calendar = new CalendarComponent(page);
  }

  /**
   * Selects the hotel destination.
   */
  async selectDestination(destination: string): Promise<void> {
    await this.destination.fill(destination);

    const suggestion = this.page.getByText(new RegExp(destination, 'i')).last();

    await expect(suggestion).toBeVisible();

    await suggestion.click();
  }

  /**
   * Selects hotel check-in and check-out dates.
   */
  async selectDates(checkInDate: string, checkOutDate: string): Promise<void> {
    await this.checkIn.click();

    await this.calendar.selectDate(checkInDate);
    await this.calendar.selectDate(checkOutDate);
  }

  /**
   * Selects the requested number of rooms and adults.
   */
  async selectGuests(rooms: number, adults: number): Promise<void> {
    await this.guestSelector.click();

    // Add application-specific room and adult controls here.
    // Use role, label, or test-id locators.
    const guestDialog = this.page.getByRole('dialog');

    await expect(guestDialog).toBeVisible();

    await expect(
      guestDialog.getByText(new RegExp(`${rooms}.*room`, 'i')),
    ).toBeVisible();

    await expect(
      guestDialog.getByText(new RegExp(`${adults}.*adult`, 'i')),
    ).toBeVisible();
  }

  /**
   * Executes the hotel search workflow.
   */
  async searchHotels(data: HotelSearchData): Promise<void> {
    await this.selectDestination(data.destination);

    await this.selectDates(data.checkInDate, data.checkOutDate);

    await this.selectGuests(data.rooms, data.adults);

    await this.searchButton.click();
  }

  /**
   * Verifies hotel results are displayed.
   */
  async verifyHotelResults(): Promise<void> {
    await expect(this.page.getByText(/hotels in/i).first()).toBeVisible();
  }
}
