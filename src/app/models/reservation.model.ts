import { Ride } from './ride.model';

export interface Reservation {
  id?: number;
  clientName?: string;
  clientPhone?: number;
  seats?: number;

  ride?: {
    id?: number;  // <--- ici on rend l'id optionnel
    departureCity: string;
    arrivalCity: string;
    date?: string;
    availableSeats?: number;
  };
}
