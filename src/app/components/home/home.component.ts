import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  posts: { id: number; title: string; content: string; }[] = [];

  constructor() { }

  ngOnInit(): void {
    // Exemple de posts statiques
    this.posts = [
      { id: 1, title: 'Nouveau service disponible', content: 'Découvrez notre nouveau service de livraison express.' },
      { id: 2, title: 'Promotion spéciale', content: 'Profitez de 20% sur vos trajets cette semaine.' },
      { id: 3, title: 'Conseils de sécurité', content: 'Nos chauffeurs respectent toutes les mesures sanitaires.' }
    ];
  }

}
