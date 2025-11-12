import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Package } from '../../models/package.model';
import { PackageService } from '../../services/package';
import { DeliveryService } from '../../services/delivery';

@Component({
  selector: 'app-add-package',
  standalone: true,
  templateUrl: './add-package.component.html',
  styleUrls: ['./add-package.component.css'],
  imports: [FormsModule, CommonModule]
})
export class AddPackageComponent implements OnInit {

  // ✅ Données du formulaire
  packageData: Package = {
    idPackage: 0,
    weight: 0,
    dimension: '',
    description: '',
    deliv: { idDelivery: 0 }
  };

  deliveries: any[] = [];

  constructor(
    private packageService: PackageService,
    private deliveryService: DeliveryService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.getDeliveries();
  }

  // ✅ Charger les livraisons disponibles
  getDeliveries(): void {
    this.deliveryService.getAllDeliveries().subscribe({
      next: (data) => {
        this.deliveries = data;
        console.log('📦 Livraisons chargées :', data);
      },
      error: (err) => console.error('❌ Erreur chargement livraisons :', err)
    });
  }

  // ✅ Ajouter un colis
  addPackage(): void {
    if (!this.packageData.weight || !this.packageData.dimension || !this.packageData.deliv.idDelivery) {
      alert('⚠️ Veuillez remplir tous les champs obligatoires.');
      return;
    }

    const userId = '1'; // ⚙️ Partenaire connecté (temporaire)

    console.log('🚀 Envoi du package :', this.packageData);

    this.packageService.addPackage(userId, this.packageData).subscribe({
      next: (response) => {
        console.log('✅ Package ajouté avec succès :', response);
        alert('✅ Package ajouté avec succès !');
        this.router.navigate(['/list-packages']);
      },
      error: (err) => {
        console.error('❌ Erreur ajout package :', err);
        alert('❌ Erreur lors de l’ajout du package.');
      }
    });
  }
}
