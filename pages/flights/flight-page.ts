import { expect, type Locator, type Page } from '@playwright/test';

import { BasePage } from '@pages/base/base-page';
import { CalendarComponent } from '@components/calendar/calendar-component';
import type { FlightSearchData } from 'types/flight.types';

/**
 * Handles flight search functionality.
 */
export class FlightPage extends BasePage {
  private readonly fromCity: Locator;

  private readonly toCity: Locator;

  private readonly departureDate: Locator;

  private readonly travelerSelector: Locator;

  private readonly searchButton: Locator;

  private readonly calendar: CalendarComponent;

  constructor(page: Page) {
    super(page);

    this.fromCity = page.locator('input[placeholder*="From"]');

    this.toCity = page.locator('input[placeholder*="To"]');

    this.departureDate = page.locator('input[placeholder*="Departure"]');

    this.travelerSelector = page.getByText(/travellers|travelers/i);

    this.searchButton = page.getByRole('button', {
      name: /search/i,
    });

    this.calendar = new CalendarComponent(page);
  }

  /**
   * Selects a city from the autocomplete suggestions.
   */
  private async selectCity(input: Locator, cityName: string): Promise<void> {
    await input.fill(cityName);

    const suggestion = this.page.getByText(new RegExp(cityName, 'i')).last();

    await expect(suggestion).toBeVisible();
    await suggestion.click();
  }

  /**
   * Selects the departure and destination cities.
   */
  async selectCities(from: string, to: string): Promise<void> {
    await this.selectCity(this.fromCity, from);
    await this.selectCity(this.toCity, to);
  }

  /**
   * Selects the departure date.
   */
  async selectDepartureDate(dateLabel: string): Promise<void> {
    await this.departureDate.click();
    await this.calendar.selectDate(dateLabel);
  }

  /**
   * Selects the number of adults.
   *
   * Replace the illustrative selectors with selectors
   * verified against the current application DOM.
   */
  async selectAdults(count: number): Promise<void> {
    await this.travelerSelector.click();

    const adultCounter = this.page.getByTestId('adult-counter');

    await expect(adultCounter).toBeVisible();

    const currentValue = Number(await adultCounter.textContent());

    for (let index = currentValue; index < count; index++) {
      await this.page
        .getByRole('button', {
          name: /increase adults/i,
        })
        .click();
    }

    for (let index = currentValue; index > count; index--) {
      await this.page
        .getByRole('button', {
          name: /decrease adults/i,
        })
        .click();
    }
  }

  /**
   * Selects the requested travel class.
   */
  async selectTravelClass(
    travelClass: FlightSearchData['travelClass'],
  ): Promise<void> {
    await this.travelerSelector.click();

    await this.page
      .getByText(travelClass, {
        exact: true,
      })
      .click();
  }

  /**
   * Executes the complete flight search workflow.
   */
  async searchFlights(data: FlightSearchData): Promise<void> {
    await this.selectCities(data.from.name, data.to.name);

    await this.selectDepartureDate(data.departureDate);

    await this.selectAdults(data.adults);

    await this.selectTravelClass(data.travelClass);

    await this.searchButton.click();
  }

  /**
   * Verifies that flight results are displayed.
   */
  async verifySearchResults(): Promise<void> {
    await expect(this.page.getByText(/flights from/i).first()).toBeVisible();
  }
}
