import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ReservationService } from '../../services/reservation.service';
import { RideService } from '../../services/ride.service';
import { Ride } from '../../models/ride.model';
import { ToastrService } from 'ngx-toastr';
import { ReservationDTO } from 'src/app/models/ReservationDTO';

@Component({
  selector: 'app-reservation-form',
  templateUrl: './reservation-form.component.html',
  styleUrls: ['./reservation-form.component.css']
})
export class ReservationFormComponent implements OnInit {
  form!: FormGroup;
  ride?: Ride;
  submitting = false;
  error: string = '';

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    public router: Router,
    private reservationService: ReservationService,
    private rideService: RideService,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    const rideId = Number(this.route.snapshot.paramMap.get('rideId'));

    if (!rideId) {
      this.toastr.error('Aucun trajet sélectionné', 'Erreur');
      return;
    }

    // Charger le trajet
    this.rideService.getById(rideId).subscribe({
      next: r => {
        this.ride = r;
        console.log("Ride récupéré :", r);
      },
      error: () => this.toastr.error('Impossible de charger le trajet', 'Erreur')
    });

    // Initialiser le formulaire
    this.form = this.fb.group({
      clientName: ['', [Validators.required, Validators.minLength(2)]],
      clientPhone: ['', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]],
      seats: [1, [Validators.required, Validators.min(1)]]
    });
  }

  submit() {
    if (this.form.invalid || !this.ride) return;

    this.submitting = true;

  if (!this.ride?.id) {
  this.toastr.error('Aucun trajet sélectionné', 'Erreur');
  return;
}

const payload: ReservationDTO = {
  clientName: this.form.value.clientName,
  seats: this.form.value.seats,
  rideId: this.ride.id, // TypeScript sait maintenant que c'est un number
  departureCity: this.ride.departureCity,
  arrivalCity: this.ride.arrivalCity,
  date: this.ride.date || ''
};


    console.log('Payload envoyé:', payload);

    this.reservationService.create(payload).subscribe({
      next: res => { 
        console.log('Réponse du backend:', res);
        this.toastr.success('Réservation réussie !', 'Succès');
        this.router.navigate(['/reservations']);
        this.submitting = false;
      },
      error: err => { 
        console.error('Erreur backend:', err);
        this.error = err.error?.message || 'Erreur lors de la réservation';
        this.toastr.error(this.error, 'Erreur');
        this.submitting = false;
      }
    });
  }

  // Getters pour le formulaire
  get clientName() { return this.form.get('clientName'); }
  get clientPhone() { return this.form.get('clientPhone'); }
  get seats() { return this.form.get('seats'); }
}
