import { Component, OnInit } from '@angular/core';
import { ReservationService } from '../../services/reservation.service';
import { Reservation } from '../../models/reservation.model';
import { ToastrService } from 'ngx-toastr';
import { ReservationDTO } from 'src/app/models/ReservationDTO';

@Component({
  selector: 'app-reservation-list',
  templateUrl: './reservation-list.component.html',
  styleUrls: ['./reservation-list.component.css']
})
export class ReservationListComponent implements OnInit {
  reservations: ReservationDTO[] = [];
  error = '';
  loading = false;

  constructor(
    private reservationService: ReservationService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadReservations();
  }

  // Charger toutes les réservations
loadReservations(): void {
  this.loading = true;

  this.reservationService.getAll().subscribe({
    next: (data: ReservationDTO[]) => {
      console.log('Réservations reçues:', data);

      // Mapper pour s'assurer que chaque réservation a un départ, arrivée et id
      this.reservations = data.map(r => ({
        id: r.id,
        clientName: r.clientName,
        seats: r.seats,
        rideId: r.rideId,
        departureCity: r.departureCity || 'N/A',
        arrivalCity: r.arrivalCity || 'N/A',
        date: r.date || ''
      }));

      this.loading = false;
    },
    error: (err) => {
      console.error(err);
      this.error = 'Impossible de charger les réservations';
      this.toastr.error(this.error, 'Erreur');
      this.loading = false;
    }
  });
}




  // Annuler une réservation
  cancel(id?: number): void {
    if (!id) return;
    this.loading = true;
    this.reservationService.cancel(id).subscribe({
      next: () => {
        this.toastr.success('Réservation annulée avec succès', 'Succès');
        this.loadReservations();
      },
      error: (err) => {
        console.error(err);
        this.error = 'Erreur lors de l\'annulation';
        this.toastr.error(this.error, 'Erreur');
        this.loading = false;
      }
    });
  }
}
