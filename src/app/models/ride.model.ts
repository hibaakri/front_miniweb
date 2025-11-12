export interface Ride {
  id?: number;
  departureCity: string;
  arrivalCity: string;
  date: string;
  availableSeats: number;
  departureTime?: string;
  reservations?: any[];
}
