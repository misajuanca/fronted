import { NgModule } from '@angular/core';
import { ProductRoutingModule } from './product-routing.module';
import { ProductComponent } from './product.component';

@NgModule({
  imports: [ProductRoutingModule, ProductComponent]
})
export class ProductModule {}
