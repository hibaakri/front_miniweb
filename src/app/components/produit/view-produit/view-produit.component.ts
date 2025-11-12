import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ProduitService } from '../../../services/produit.service';
import { Produit } from '../../../models/produit';

@Component({
  selector: 'app-view-produit',
  templateUrl: './view-produit.component.html',
  styleUrls: ['./view-produit.component.css']
})
export class ViewProduitComponent implements OnInit {
  produit: Produit | null = null; // ✅ plus sûr que "?"

  constructor(
    private route: ActivatedRoute,
    private produitService: ProduitService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');

    // ✅ Vérification de l'id
    if (idParam) {
      const id = Number(idParam);
      this.produitService.getProduitById(id).subscribe({
        next: (data) => (this.produit = data),
        error: (err) => console.error('Erreur lors du chargement du produit', err)
      });
    } else {
      console.warn('Aucun ID trouvé dans l’URL');
      this.router.navigate(['/produits']);
    }
  }

  retour(): void {
    this.router.navigate(['/produits']);
  }
}
