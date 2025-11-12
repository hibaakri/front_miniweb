import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DeliveryService } from '../../services/delivery';
import { Delivery } from '../../models/delivery.model';

@Component({
  selector: 'app-edit-delivery',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './edit-delivery.component.html',
  styleUrls: ['./edit-delivery.component.css']
})
export class EditDeliveryComponent implements OnInit {

  delivery: Delivery = {
    idDelivery: 0,
    priorty: 'STANDARD',
    dateDelivery: '',
    statusDelivery: '',
    pointStarting: '',
    pointArrival: '',
    distanceDelivery: 0
  };

  constructor(
    private route: ActivatedRoute,
    private deliveryService: DeliveryService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.deliveryService.getDeliveryById(+id).subscribe(
        data => this.delivery = data,
        error => console.error('❌ Error fetching delivery:', error)
      );
    }
  }

  // ✅ Mettre à jour la livraison
  saveChanges(): void {
    this.deliveryService.updateDelivery(this.delivery.idDelivery!, this.delivery).subscribe(
      () => {
        alert('✅ Delivery updated successfully!');
        this.router.navigate(['/deliveries']);
      },
      error => {
        console.error('❌ Error updating delivery:', error);
        alert('Update failed.');
      }
    );
  }

  // ✅ Annuler et retourner vers la liste
  cancel(): void {
    this.router.navigate(['/deliveries']);
  }
}
