/**
 * Represents a city used in flight search.
 */
export interface City {
  name: string;
  code: string;
}

/**
 * Represents flight search information.
 */
export interface FlightSearchData {
  from: City;
  to: City;
  departureDate: string;
  returnDate?: string;
  adults: number;
  children: number;
  infants: number;
  travelClass: 'Economy' | 'Premium Economy' | 'Business';
}
