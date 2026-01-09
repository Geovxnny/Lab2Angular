import { Routes } from '@angular/router';
import { ProductoListComponent } from './components/producto/producto-list.component';
import { TipoProductoListComponent } from './components/tipo-producto/tipo-producto-list.component';

export const routes: Routes = [
  { path: 'productos', component: ProductoListComponent },
  { path: 'tipos-productos', component: TipoProductoListComponent },
  { path: '', redirectTo: '/productos', pathMatch: 'full' } // Redirección por defecto
];
