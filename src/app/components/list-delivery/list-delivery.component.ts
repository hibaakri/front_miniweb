import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { DeliveryService } from '../../services/delivery';

@Component({
  selector: 'app-list-delivery',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './list-delivery.component.html',
  styleUrls: ['./list-delivery.component.css']
})
export class ListDeliveryComponent implements OnInit {
  deliveries: any[] = [];
  filteredDeliveries: any[] = [];
  priorityFilter = '';

  constructor(
    private deliveryService: DeliveryService,
    private cdr: ChangeDetectorRef // ✅ ajouté
  ) {}

  ngOnInit(): void {
    this.getAllDeliveries();
  }

  getAllDeliveries(): void {
    this.deliveryService.getAllDeliveries().subscribe({
      next: (data) => {
        console.log('📦 Livraisons chargées :', data);
        this.deliveries = data;
        this.filteredDeliveries = [...this.deliveries]; // affichage immédiat
        this.cdr.detectChanges(); // ✅ force Angular à rafraîchir l’affichage
      },
      error: (err) => console.error('❌ Erreur récupération livraisons', err)
    });
  }

  applyFilters(): void {
    this.filteredDeliveries = this.deliveries.filter(delivery => {
      return this.priorityFilter ? delivery.priorty === this.priorityFilter : true;
    });
  }

  deleteDelivery(id: number): void {
    if (confirm('Voulez-vous vraiment supprimer cette livraison ?')) {
      this.deliveryService.deleteDelivery(id).subscribe(() => {
        this.deliveries = this.deliveries.filter(delivery => delivery.idDelivery !== id);
        this.filteredDeliveries = [...this.deliveries];
        this.cdr.detectChanges(); // ✅ pour mise à jour immédiate
        alert('✅ Livraison supprimée !');
      });
    }
  }
}
