import { Component, OnInit } from '@angular/core';
import { Product } from '@app/model/product';
import { ProductService } from '@app/service/product';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.css'],
  standalone: true,
  imports: [ CommonModule, RouterModule ]
})
export class ProductListComponent implements OnInit {

  products: Product[] = [];

  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.findAll().subscribe(data => {
      this.products = data;
    });
  }

  delete(id: number): void {
    // Requisito: Modal de confirmación [cite: 121]
    const isConfirmed = confirm('¿Está seguro de que desea eliminar este producto?');
    
    if (isConfirmed) {
      this.productService.delete(id).subscribe(() => {
        // Recarga la lista después de borrar
        this.loadProducts();
      });
    }
  }
}
