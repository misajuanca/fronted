import { NgModule } from '@angular/core';
import { MedicRoutingModule } from './medic-routing.module';
import { MedicComponent } from './medic.component';

@NgModule({
  imports: [MedicRoutingModule, MedicComponent]
})
export class MedicModule {}
