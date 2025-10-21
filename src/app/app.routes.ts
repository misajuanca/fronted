import { Routes } from '@angular/router';
import { PatientComponent } from './pages/patient-component/patient-component';
import { MedicComponent } from './pages/medic-component/medic-component';
import { PatientEditComponent } from './pages/patient-component/patient-edit-component/patient-edit-component';
import { ProductListComponent } from './pages/product/product-list/product-list';
import { ProductFormComponent } from './pages/product/product-form/product-form';

export const routes: Routes = [
    { path: '', redirectTo: 'pages/patient', pathMatch: 'full' },
    { 
        path: 'pages/patient', 
        component: PatientComponent,
        children: [
            { path: 'new', component: PatientEditComponent},
            { path: 'edit/:id', component: PatientEditComponent}
        ]
    },
    { 
        path: 'pages/medic', 
        component: MedicComponent
    },
    {
        path: 'pages/product',
        component: ProductListComponent
    },
    {
        path: 'pages/product/form',
        component: ProductFormComponent
    },
    {
        path: 'pages/product/form/:id',
        component: ProductFormComponent
    }
];
