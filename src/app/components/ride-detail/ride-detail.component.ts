import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RideService } from '../../services/ride.service';
import { Ride } from '../../models/ride.model';
import { ToastrService } from 'ngx-toastr'; // <-- importer Toastr

@Component({
  selector: 'app-ride-detail',
  templateUrl: './ride-detail.component.html',
  styleUrls: ['./ride-detail.component.css']
})
export class RideDetailComponent implements OnInit {
  ride?: Ride;
  loading = false;
  error = '';

  constructor(private route: ActivatedRoute, private rideService: RideService, public router: Router, private toastr: ToastrService) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) this.load(id);
  }

load(id: number) {
  this.loading = true;
  this.rideService.getById(id).subscribe({
    next: r => { this.ride = r; this.loading = false; },
    error: () => { this.error = 'Ride introuvable'; this.loading = false; }
  });
}


  reserve() {
    if (this.ride && this.ride.id) {
      this.router.navigate(['/reserve', this.ride.id]);
      this.toastr.info('Vous êtes redirigé vers le formulaire de réservation', 'Info'); // <-- Toastr info
    }
  }
}
