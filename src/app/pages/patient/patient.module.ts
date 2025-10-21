import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PatientRoutingModule } from './patient-routing.module';
import { PatientPageComponent } from './patient.component';

@NgModule({
  imports: [CommonModule, PatientRoutingModule, PatientPageComponent]
})
export class PatientModule {}
