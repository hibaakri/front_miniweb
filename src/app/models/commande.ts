import { Produit } from './produit';

export interface Commande {
  idCommande?: number;
  dateCommande: string;
  statut: string;
  total: number;
  produits: Produit[];
}
