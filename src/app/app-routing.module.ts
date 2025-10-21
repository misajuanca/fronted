import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [

  { path: '', redirectTo: 'pages/patient', pathMatch: 'full' },

  // --- ESTAS RUTAS PROBABLEMENTE FALTAN ---
  {
    path: 'pages/patient',
    loadChildren: () => import('./pages/patient/patient.module').then(m => m.PatientModule)
  },
  {
    path: 'pages/medic',
    loadChildren: () => import('./pages/medic/medic.module').then(m => m.MedicModule)
  },
  // (Aquí irían las otras rutas como 'search', 'report', etc., si existen)

  // --- ¡¡AQUÍ ESTÁ LA RUTA PARA TU MÓDULO DE PRODUCTO!! ---
  {
    path: 'pages/product',
    loadChildren: () => import('./pages/product/product.module').then(m => m.ProductModule)
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }