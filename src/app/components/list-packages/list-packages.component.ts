import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';   // ✅ Pour *ngIf et *ngFor
import { RouterModule } from '@angular/router';   // ✅ Pour routerLink
import { PackageService } from '../../services/package';
import { Package } from '../../models/package.model';

@Component({
  selector: 'app-list-packages',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './list-packages.component.html',
  styleUrls: ['./list-packages.component.css']
})
export class ListPackagesComponent implements OnInit {
  packages: Package[] = [];

  constructor(
    private packageService: PackageService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.getAllPackages();
  }

  getAllPackages(): void {
    this.packageService.getAllPackages().subscribe({
      next: (data) => {
        console.log("📦 Packages reçus :", data);
        this.packages = data;
        this.cdr.detectChanges(); // ✅ Force l’affichage
      },
      error: (error) => {
        console.error('❌ Erreur chargement packages :', error);
      }
    });
  }

  deletePackage(idPackage: number): void {
    if (confirm('Voulez-vous vraiment supprimer ce package ?')) {
      this.packageService.deletePackage(idPackage).subscribe(() => {
        this.packages = this.packages.filter(pkg => pkg.idPackage !== idPackage);
        this.cdr.detectChanges();
        alert('✅ Package supprimé avec succès !');
      });
    }
  }
}
