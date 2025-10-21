// Ruta: src/app/pages/product/product.routes.ts

import { Routes } from '@angular/router';
import { ProductListComponent } from './product-list/product-list';
import { ProductFormComponent } from './product-form/product-form';

// Esta es la lista de rutas HIJAS para "product"
export const PRODUCT_ROUTES: Routes = [
  { 
    path: '', // La ruta vacía (ej: .../pages/product)
    component: ProductListComponent 
  },
  { 
    path: 'form', // La ruta (ej: .../pages/product/form)
    component: ProductFormComponent 
  },
  { 
    path: 'form/:id', // La ruta (ej: .../pages/product/form/123)
    component: ProductFormComponent 
  }
];