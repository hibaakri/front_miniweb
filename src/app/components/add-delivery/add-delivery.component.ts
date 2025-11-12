import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { DeliveryService } from '../../services/delivery';
import { Delivery } from '../../models/delivery.model';

@Component({
  selector: 'app-add-delivery',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './add-delivery.component.html',
  styleUrls: ['./add-delivery.component.css']
})
export class AddDeliveryComponent implements OnInit {

  // ✅ Objet représentant une nouvelle livraison
  delivery: Delivery = {
    priorty: 'STANDARD',
    dateDelivery: '',
    statusDelivery: '',
    pointArrival: '',
    pointStarting: '',
    distanceDelivery: 0,
   
  };

  constructor(
    private deliveryService: DeliveryService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // Si tu veux initialiser des données plus tard
  }

  // ✅ Méthode appelée lors de la soumission du formulaire
  saveDelivery(): void {
    // ⚙️ Pour l’instant, on met en dur un userId temporaire (sera remplacé par Keycloak plus tard)
    const userId = '1';

    // 🧩 Vérification des champs obligatoires
    if (!this.delivery.pointStarting || !this.delivery.pointArrival || !this.delivery.dateDelivery) {
      alert('⚠️ Please fill all required fields before saving.');
      return;
    }

    console.log('🚀 Sending delivery to backend:', this.delivery);

    // ✅ Appel du service Angular pour enregistrer la livraison
    this.deliveryService.addDelivery(userId, this.delivery).subscribe({
      next: (response) => {
        console.log('✅ Delivery added successfully:', response);
        alert('✅ Delivery added successfully!');
        this.router.navigate(['/deliveries']); // redirection vers la liste des livraisons
      },
      error: (error) => {
        console.error('❌ Error adding delivery:', error);
        alert('❌ Failed to add delivery. Please check console logs.');
      }
    });
  }
}
