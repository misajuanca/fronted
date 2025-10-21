import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Category } from 'src/app/model/category';
import { Family } from 'src/app/model/family';
import { Laboratory } from 'src/app/model/laboratory';
import { CategoryService } from 'src/app/service/category';
import { FamilyService } from 'src/app/service/family';
import { LaboratoryService } from 'src/app/service/laboratory';
import { ProductService } from 'src/app/service/product';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.html',
  styleUrls: ['./product-form.css'],
  standalone: true, 
  imports: [ 
    CommonModule,
    ReactiveFormsModule,
    RouterModule
  ]
})
export class ProductFormComponent implements OnInit {

  form!: FormGroup; // El '!' asegura a TypeScript que será inicializado
  isEditMode: boolean = false;
  currentProductId: number | null = null;

  // Arrays para almacenar los datos de los dropdowns
  categories: Category[] = [];
  families: Family[] = [];
  laboratories: Laboratory[] = [];

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private router: Router,
    private route: ActivatedRoute,

    private categoryService: CategoryService,
    private familyService: FamilyService,
    private laboratoryService: LaboratoryService
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      description: ['', [Validators.maxLength(255)]],
      expired: [''],
      presentation: ['', [Validators.maxLength(100)]],
      stock: [0, [Validators.required, Validators.min(0)]],
      unit_price: [0, [Validators.required, Validators.min(0)]],
      category: [null, [Validators.required]],
      family: [null, [Validators.required]],
      laboratory: [null, [Validators.required]]
    });
  }

  ngOnInit(): void {
    this.loadDropdowns();
    this.checkRouteParams();
  }

  /**
   * Carga los datos para las listas desplegables (selects)
   */
  loadDropdowns(): void {
    this.categoryService.findAll().subscribe(data => this.categories = data);
    this.familyService.findAll().subscribe(data => this.families = data);
    this.laboratoryService.findAll().subscribe(data => this.laboratories = data);
  }

  /**
   * Revisa si la URL contiene un ID para saber si estamos en modo "Editar"
   */
  checkRouteParams(): void {
    this.route.params.subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.currentProductId = +params['id']; // El '+' convierte el string a número
        
        // Si es modo edición, busca el producto por ID y rellena el formulario
        this.productService.findById(this.currentProductId).subscribe(product => {
          this.form.patchValue(product);
        });
      }
    });
  }

  /**
   * Se ejecuta al presionar el botón de "Guardar"
   */
  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched(); // Muestra los errores si el formulario es inválido
      return;
    }

    const productData = this.form.value;

    if (this.isEditMode && this.currentProductId) {
      // Modo Edición: Llama al servicio de actualizar
      this.productService.update(this.currentProductId, productData).subscribe(() => {
        this.router.navigate(['/pages/product']); // Vuelve a la lista
      });
    } else {
      // Modo Creación: Llama al servicio de guardar
      this.productService.save(productData).subscribe(() => {
        this.router.navigate(['/pages/product']); // Vuelve a la lista
      });
    }
  }

  /**
   * Helper para acceder fácilmente a los controles del formulario desde el HTML
   */
  get f() {
    return this.form.controls;
  }

  /**
   * Función OBLIGATORIA para que los <select> funcionen con objetos
   * Compara los objetos para saber cuál seleccionar en modo "Editar"
   */
  compareObjects(o1: any, o2: any): boolean {
    if (o1 && o2) {
      // Compara por el ID único de cada modelo
      if (o1.id_category && o2.id_category) {
        return o1.id_category === o2.id_category;
      }
      if (o1.id_family && o2.id_family) {
        return o1.id_family === o2.id_family;
      }
      if (o1.id_laboratory && o2.id_laboratory) {
        return o1.id_laboratory === o2.id_laboratory;
      }
    }
    // Si no puede comparar por ID, hace una comparación simple
    return o1 === o2;
  }
}
