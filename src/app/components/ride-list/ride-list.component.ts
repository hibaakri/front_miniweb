import { Component, OnInit } from '@angular/core';
import { RideService, RideDTO } from '../../services/ride.service';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-ride-list',
  templateUrl: './ride-list.component.html',
  styleUrls: ['./ride-list.component.css']
})
export class RideListComponent implements OnInit {
  rides: RideDTO[] = [];
  loading = false;
  error = '';

  constructor(
    private rideService: RideService, 
    private router: Router, 
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading = true;
    this.rideService.getAll().subscribe({
      next: data => {
        console.log('Rides reçus :', data); // <-- AJOUT IMPORTANT
        this.rides = data;
        this.loading = false;
      },
      error: (err) => { 
        console.error(err); // <-- Pour voir l’erreur complète
        this.error = 'Impossible de charger les rides'; 
        this.loading = false; 
      }
    });
  }

  open(ride: RideDTO) {
    this.router.navigate(['/rides', ride.id]);
  }

  reserveNow(rideId?: number) {
    if (rideId !== undefined) {
      this.router.navigate(['/reserve', rideId]);
      this.toastr.info('Vous êtes redirigé vers le formulaire de réservation', 'Info');
    } else {
      this.toastr.error('Impossible de réserver : ride invalide', 'Erreur');
    }
  }
}
