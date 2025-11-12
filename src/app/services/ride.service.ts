import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';

// Interface DTO pour Angular
export interface RideDTO {
  id: number;
  departureCity: string;
  arrivalCity: string;
  availableSeats: number;
  date: string; // string pour correspondre à Spring DTO
  reservations?: any[]; // facultatif
}

@Injectable({
  providedIn: 'root'
})
export class RideService {

  private baseUrl = "http://localhost:8084/api/rides";

  constructor(private http: HttpClient) { }

  // Récupérer tous les rides
  getAll(): Observable<RideDTO[]> {
    return this.http.get<RideDTO[]>(this.baseUrl);
  }

  // Récupérer un ride par son id
  getById(id: number): Observable<RideDTO> {
    return this.http.get<RideDTO>(`${this.baseUrl}/${id}`);
  }

  // Créer un nouveau ride
  create(ride: RideDTO): Observable<RideDTO> {
    return this.http.post<RideDTO>(this.baseUrl, ride);
  }

  // Mettre à jour un ride existant
  update(id: number, ride: RideDTO): Observable<RideDTO> {
    return this.http.put<RideDTO>(`${this.baseUrl}/${id}`, ride);
  }

  // Supprimer un ride
  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/${id}`);
  }

  // Méthode mock pour test front sans back-end
  mockRides(): Observable<RideDTO[]> {
    const rides: RideDTO[] = [
      { id: 1, departureCity: 'Sfax', arrivalCity: 'Tunis', date: '2025-11-15 08:00', availableSeats: 4, reservations: [] },
      { id: 2, departureCity: 'Gabès', arrivalCity: 'Sousse', date: '2025-11-16 14:30', availableSeats: 3, reservations: [] },
      { id: 3, departureCity: 'Tunis', arrivalCity: 'Sfax', date: '2025-11-17 09:15', availableSeats: 2, reservations: [] }
    ];
    return of(rides);
  }
}
