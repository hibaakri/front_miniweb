import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProduitService } from '../../../services/produit.service';
import { Produit } from '../../../models/produit';

@Component({
  selector: 'app-edit-produit',
  templateUrl: './edit-produit.component.html',
  styleUrls: ['./edit-produit.component.css']
})
export class EditProduitComponent implements OnInit {
  produit!: Produit; // ✅ utiliser "!" pour indiquer que ce sera défini plus tard
  loading = true;    // ✅ indicateur de chargement

  constructor(
    private produitService: ProduitService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (isNaN(id) || id <= 0) {
      alert('ID produit invalide.');
      this.router.navigate(['/produits']);
      return;
    }

    this.produitService.getProduitById(id).subscribe({
      next: (data) => {
        this.produit = data;
        this.loading = false;
      },
      error: (err) => {
        console.error('Erreur lors du chargement du produit :', err);
        alert('Impossible de charger le produit.');
        this.router.navigate(['/produits']);
      }
    });
  }

  onSubmit(): void {
    if (!this.produit) return;

    this.produitService.updateProduit(this.produit.idProduit, this.produit).subscribe({
      next: () => {
        alert('✅ Produit modifié avec succès');
        this.router.navigate(['/produits']);
      },
      error: (err) => {
        console.error('Erreur lors de la modification du produit :', err);
        alert('❌ Erreur lors de la modification du produit');
      }
    });
  }

  annuler(): void {
    this.router.navigate(['/produits']);
  }
}
