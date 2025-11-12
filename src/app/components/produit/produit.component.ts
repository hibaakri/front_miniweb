import { Component, OnInit } from '@angular/core';
import { ProduitService } from '../../services/produit.service';
import { Produit } from 'src/app/models/produit';

@Component({
  selector: 'app-produit',
  templateUrl: './produit.component.html',
  styleUrls: ['./produit.component.css']
})
export class ProduitComponent implements OnInit {

  produits: Produit[] = [];
  selectedProduit: Produit | null = null;

  constructor(private produitService: ProduitService) { }

  ngOnInit(): void {
    this.getProduits();
  }

  getProduits(): void {
    this.produitService.getProduits().subscribe(data => this.produits = data);
  }

  selectProduit(produit: Produit): void {
    this.selectedProduit = {...produit}; // copie pour modifier
  }

  saveProduit(): void {
    if (this.selectedProduit?.idProduit) {
      this.produitService.updateProduit(this.selectedProduit.idProduit, this.selectedProduit)
        .subscribe(() => this.getProduits());
    } else {
      this.produitService.createProduit(this.selectedProduit!)
        .subscribe(() => this.getProduits());
    }
    this.selectedProduit = null;
  }

  deleteProduit(id: number): void {
    this.produitService.deleteProduit(id)
      .subscribe(() => this.getProduits());
  }

  newProduit(): void {
    this.selectedProduit = { idProduit: 0, nomProduit: '', description: '', quantiteProduit: 0, prixProduit: 0,  images: [] };

  }
}
