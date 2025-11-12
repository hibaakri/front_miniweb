import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PackageService } from '../../services/package';
import { DeliveryService } from '../../services/delivery';
import { Package } from '../../models/package.model';

@Component({
  selector: 'app-edit-package',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './edit-package.component.html',
  styleUrls: ['./edit-package.component.css']
})
export class EditPackageComponent implements OnInit {
  packageData: Package = {
    idPackage: 0,
    weight: null,
    dimension: '',
    description: '',
    deliv: { idDelivery: 0 }  // ✅ correction ici
  };

  deliveries: any[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private packageService: PackageService,
    private deliveryService: DeliveryService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadPackage(id);
    this.loadDeliveries();
  }

  loadPackage(id: number): void {
    this.packageService.getPackageById(id).subscribe({
      next: (data) => {
        this.packageData = data;
        if (!this.packageData.deliv) {         // ✅ sécurité ajoutée
          this.packageData.deliv = { idDelivery: 0 };
        }
      },
      error: (err) => console.error('❌ Erreur lors du chargement du package', err)
    });
  }

  loadDeliveries(): void {
    this.deliveryService.getAllDeliveries().subscribe({
      next: (data) => (this.deliveries = data),
      error: (err) => console.error('❌ Erreur chargement livraisons', err)
    });
  }

  updatePackage(): void {
    this.packageService.updatePackage(this.packageData.idPackage, this.packageData).subscribe({
      next: () => {
        alert('✅ Package mis à jour avec succès !');
        this.router.navigate(['/list-packages']);
      },
      error: (err) => {
        console.error('❌ Erreur lors de la mise à jour du package', err);
        alert('Erreur lors de la mise à jour.');
      }
    });
  }
}
