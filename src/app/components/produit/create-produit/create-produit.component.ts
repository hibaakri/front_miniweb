import { Component } from '@angular/core';
import { Produit } from 'src/app/models/produit';
import { ProduitService } from 'src/app/services/produit.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-produit',
  templateUrl: './create-produit.component.html',
  styleUrls: ['./create-produit.component.css']
})
export class CreateProduitComponent {
  produit: Produit = {
    idProduit: 0,
    nomProduit: '',
    description: '',
    quantiteProduit: 0,
    prixProduit: 0,
    images: []
  };

  constructor(private produitService: ProduitService, private router: Router) {}

  ajouterProduit(): void {
    this.produitService.createProduit(this.produit).subscribe({
      next: (data) => {
        console.log('Produit ajouté avec succès', data);
        alert('✅ Produit ajouté avec succès !');
        this.router.navigate(['/produits']); // Redirige vers la liste
      },
      error: (err) => {
        console.error('Erreur lors de l’ajout du produit :', err);
        alert('❌ Erreur lors de l’ajout du produit !');
      }
    });
  }
}

