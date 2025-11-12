import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Reservation } from '../models/reservation.model';
import { ReservationDTO } from '../models/ReservationDTO';

@Injectable({ providedIn: 'root' })
export class ReservationService {
  getAllReservations() {
    throw new Error('Method not implemented.');
  }
  private base = 'http://localhost:8084/api/reservations';
  constructor(private http: HttpClient) { }

  // getAll(): Observable<Reservation[]> { return this.http.get<Reservation[]>(this.base); }
getAll(): Observable<ReservationDTO[]> {
  return this.http.get<ReservationDTO[]>(this.base); // <-- juste la base URL
}


  getById(id: number) { return this.http.get<Reservation>(`${this.base}/${id}`); }
  // create(res: Reservation) { return this.http.post<Reservation>(this.base, res); }
 create(reservation: ReservationDTO) {
    return this.http.post<Reservation>(this.base, reservation); // <-- pas de double /api/reservations
  }


  cancel(id: number) { return this.http.delete(`${this.base}/${id}`); }
}