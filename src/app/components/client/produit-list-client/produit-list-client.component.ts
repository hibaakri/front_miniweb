import { Component, OnInit } from '@angular/core';
import { ProduitService } from '../../../services/produit.service';
import { Produit } from 'src/app/models/produit';

@Component({
  selector: 'app-produit-list-client',
  templateUrl: './produit-list-client.component.html',
  styleUrls: ['./produit-list-client.component.css']
})
export class ProduitListClientComponent implements OnInit {

  produits: Produit[] = []; // produits récupérés depuis le service
  panier: Produit[] = [];   // panier de l'utilisateur
  fraisLivraison: number = 20; // DT

  constructor(private produitService: ProduitService) { }

  ngOnInit(): void {
  this.produits = [
    { idProduit: 1, nomProduit: 'Housse de siège en cuir', description: 'Protège les sièges et améliore le confort', prixProduit: 120, quantiteProduit: 10, images: ['assets/images/housse.jpg'] },
    { idProduit: 2, nomProduit: 'Pare-soleil avant', description: 'Protection contre les rayons UV pour le pare-brise', prixProduit: 75, quantiteProduit: 10, images: ['assets/images/pare.jpg'] },
    { idProduit: 3, nomProduit: 'Chiffon microfibre', description: 'Chiffon doux pour essuyage sans rayure', prixProduit: 15, quantiteProduit: 10, images: ['assets/images/chiffon.jpg'] },
    { idProduit: 4, nomProduit: 'Pulvérisateur lave-glace', description: 'Produit pour pare-brise et vitres', prixProduit: 24, quantiteProduit: 10, images: ['assets/images/lave.jpg'] },
    { idProduit: 5, nomProduit: 'Ampoule phare H7', description: 'Ampoule H7 haute performance', prixProduit: 37, quantiteProduit: 10, images: ['assets/images/ampoule.jpg'] },
    { idProduit: 6, nomProduit: 'Rétroviseur extérieur', description: 'Rétroviseur latéral universel', prixProduit: 40, quantiteProduit: 10, images: ['assets/images/retro.jpg'] },
    { idProduit: 5, nomProduit: 'Kit anti-rayures', description: 'Kit réparation rayures de carrosserie', prixProduit: 38, quantiteProduit: 10, images: ['assets/images/kit.jpg'] }
  ];
  }



  // Charger les produits depuis le microservice
  chargerProduits(): void {
    this.produitService.getProduits().subscribe({
      next: (data) => this.produits = data,
      error: (err) => console.error('Erreur lors du chargement des produits :', err)
    });
  }

  // Ajouter un produit au panier
  ajouterAuPanier(produit: Produit) {
    const item = this.panier.find(p => p.idProduit === produit.idProduit);
    if (item) {
      item.quantiteProduit!++;
    } else {
      this.panier.push({ ...produit, quantiteProduit: 1 });
    }
  }

  // Supprimer un produit du panier
  supprimerDuPanier(produit: Produit) {
    this.panier = this.panier.filter(p => p.idProduit !== produit.idProduit);
  }

  // Calculer le total avec frais de livraison
  total(): number {
    return this.panier.reduce((acc, p) => acc + (p.prixProduit * (p.quantiteProduit || 1)), 0) + this.fraisLivraison;
  }

  // Valider la commande
  validerCommande() {
    alert(`Commande validée ! Total à payer : ${this.total()} DT`);
    this.panier = []; // vider le panier
  }

  // Continuer les achats
  continuerAchats() {
    alert('Vous pouvez continuer vos achats');
  }
}
