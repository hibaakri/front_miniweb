import { Routes } from '@angular/router';
import { AddDeliveryComponent } from './components/add-delivery/add-delivery.component';
import { ListDeliveryComponent } from './components/list-delivery/list-delivery.component';
import { EditDeliveryComponent } from './components/edit-delivery/edit-delivery.component';
import { AddPackageComponent } from './components/add-package/add-package.component';
import { ListPackagesComponent } from './components/list-packages/list-packages.component';
import { EditPackageComponent } from './components/edit-package/edit-package.component';








export const routes: Routes = [
      { path: '', redirectTo: 'deliveries', pathMatch: 'full' },
        { path: 'deliveries', component: ListDeliveryComponent },

        { path: 'add-delivery', component: AddDeliveryComponent },
        { path: 'edit-delivery/:id', component: EditDeliveryComponent },
          { path: 'add-package', component: AddPackageComponent },
            { path: 'list-packages', component: ListPackagesComponent },
              { path: 'edit-package/:id', component: EditPackageComponent },






];
