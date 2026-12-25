import { Component, inject, input, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { forkJoin, of } from 'rxjs';
import { Producto, TipoProducto } from '../../models/producto';
import { Categoria } from '../../models/categoria';
import { ProductoApi } from '../../services/producto-api';

@Component({
  selector: 'app-producto-formulario',
  imports: [FormsModule, RouterLink],
  templateUrl: './producto-formulario.html',
  styleUrl: './producto-formulario.css'
})
export class ProductoFormulario implements OnInit {

  private api = inject(ProductoApi);
  private router = inject(Router);

  id = input<string>();

  categorias = signal<Categoria[]>([]);
  cargando = signal(true);
  guardando = signal(false);
  error = signal<string | null>(null);

  nombre = '';
  precioBase: number | null = null;
  stock: number | null = null;
  categoriaId: string | null = null;
  tipo: TipoProducto = 'prenda';
  descripcion = '';

  ngOnInit(): void {
    const id = this.id();

    forkJoin({
      categorias: this.api.listarCategorias(),
      producto: id ? this.api.obtener(id) : of(null)
    }).subscribe({
      next: ({ categorias, producto }) => {
        this.categorias.set(categorias);

        if (producto) {
          this.nombre = producto.nombre;
          this.precioBase = producto.precioBase;
          this.stock = producto.stock;
          this.categoriaId = producto.categoriaId;
          this.tipo = producto.tipo;
          this.descripcion = producto.descripcion || '';
        }

        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudieron cargar los datos.');
        this.cargando.set(false);
      }
    });
  }

  guardar(): void {
    if (
      !this.nombre.trim() ||
      this.precioBase === null ||
      this.precioBase <= 0 ||
      this.stock === null ||
      this.stock < 0 ||
      !Number.isInteger(this.stock) ||
      this.categoriaId === null ||
      !this.categorias().some(c => c.id === this.categoriaId)
    ) {
      this.error.set('Debe completar correctamente los campos.');
      return;
    }

    const producto: Omit<Producto, 'id'> = {
      nombre: this.nombre.trim(),
      precioBase: this.precioBase,
      stock: this.stock,
      categoriaId: this.categoriaId,
      tipo: this.tipo,
      descripcion: this.descripcion
    };

    this.guardando.set(true);
    this.error.set(null);

    const id = this.id();

    const peticion = id
      ? this.api.actualizar(id, producto)
      : this.api.crear(producto);

    peticion.subscribe({
      next: (datos) => {
        this.guardando.set(false);
        this.router.navigate(['/productos', datos.id]);
      },
      error: (err) => {
        this.error.set(
          err.error?.mensaje || 'No se pudo guardar el producto.'
        );
        this.guardando.set(false);
      }
    });
  }
}