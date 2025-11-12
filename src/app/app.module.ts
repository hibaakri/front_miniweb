import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ToastrModule } from 'ngx-toastr';

// 🔹 Composants principaux
import { AppComponent } from './app.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { LoaderComponent } from './components/loader/loader.component';
import { HomeComponent } from './components/home/home.component';

// 🔹 Rides
import { RideListComponent } from './components/ride-list/ride-list.component';
import { RideDetailComponent } from './components/ride-detail/ride-detail.component';
import { ReservationFormComponent } from './components/reservation-form/reservation-form.component';
import { ReservationListComponent } from './components/reservation-list/reservation-list.component';

// 🔹 Delivery & Packages
import { AddDeliveryComponent } from './components/add-delivery/add-delivery.component';
import { AddPackageComponent } from './components/add-package/add-package.component';
import { EditDeliveryComponent } from './components/edit-delivery/edit-delivery.component';
import { EditPackageComponent } from './components/edit-package/edit-package.component';
import { ListDeliveryComponent } from './components/list-delivery/list-delivery.component';
import { ListPackagesComponent } from './components/list-packages/list-packages.component';

// 🔹 Commandes
import { CreateCommandeComponent } from './components/commande/create-commande/create-commande.component';
import { EditCommandeComponent } from './components/commande/edit-commande/edit-commande.component';
import { ListCommandeComponent } from './components/commande/list-commande/list-commande.component';
import { ViewCommandeComponent } from './components/commande/view-commande/view-commande.component';

// 🔹 Produits
import { CreateProduitComponent } from './components/produit/create-produit/create-produit.component';
import { EditProduitComponent } from './components/produit/edit-produit/edit-produit.component';
import { ViewProduitComponent } from './components/produit/view-produit/view-produit.component';
import { ProduitListClientComponent } from './components/client/produit-list-client/produit-list-client.component';



@NgModule({
  declarations: [
    // 🧱 Composants partagés
    AppComponent,
    NavbarComponent,
    LoaderComponent,
    HomeComponent,

    // 🚗 Ride
    RideListComponent,
    RideDetailComponent,
    ReservationFormComponent,
    ReservationListComponent,

    // 📦 Delivery & Packages
    // AddDeliveryComponent,
    // AddPackageComponent,
    // EditDeliveryComponent,
    // EditPackageComponent,
    // ListDeliveryComponent,
    // ListPackagesComponent,

    // 🛒 Commandes
    CreateCommandeComponent,
    EditCommandeComponent,
    ListCommandeComponent,
    ViewCommandeComponent,

    // 🧃 Produits
    CreateProduitComponent,
    EditProduitComponent,
    ViewProduitComponent,
    ProduitListClientComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    FormsModule,           // ✅ Nécessaire pour ngModel
    ReactiveFormsModule,
    BrowserAnimationsModule,
    ToastrModule.forRoot(),

    RouterModule.forRoot([
      { path: '', component: HomeComponent },
      { path: 'rides', component: RideListComponent },
      { path: 'rides/:id', component: RideDetailComponent },
      { path: 'reservations', component: ReservationListComponent },
      { path: 'reserve/:rideId', component: ReservationFormComponent },

      // 🚚 Deliveries & Packages
      { path: 'deliveries', component: ListDeliveryComponent },
      { path: 'add-delivery', component: AddDeliveryComponent },
      { path: 'edit-delivery/:id', component: EditDeliveryComponent },
      { path: 'add-package', component: AddPackageComponent },
      { path: 'list-packages', component: ListPackagesComponent },
      { path: 'edit-package/:id', component: EditPackageComponent },

      // 🧃 Produits
      { path: 'admin/produits/ajouter', component: CreateProduitComponent },
      { path: 'admin/produits/modifier/:id', component: EditProduitComponent },
      { path: 'admin/produits/details/:id', component: ViewProduitComponent },
      { path: 'produits', component: ProduitListClientComponent },

      // 🛒 Commandes
      { path: 'commandes', component: ListCommandeComponent },
      { path: 'commandes/ajouter', component: CreateCommandeComponent },
      { path: 'commandes/modifier/:id', component: EditCommandeComponent },
      { path: 'commandes/details/:id', component: ViewCommandeComponent },

      // Redirection par défaut
      { path: '', redirectTo: '/produits', pathMatch: 'full' }
    ])
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
