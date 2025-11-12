export interface ReservationDTO {
  id?: number;               // id de la réservation
  clientName: string;
  seats: number;
  rideId: number;            // id du ride
  departureCity?: string;
  arrivalCity?: string;
  date?: string;
}
