import { Component, inject, input, signal, OnInit } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { Producto } from '../../models/producto';
import { ProductoApi } from '../../services/producto-api';
import { CategoriaApi } from '../../services/categoria-api';
import { EstadoStockPipe } from '../../pipes/estado-stock-pipe';

@Component({
  selector: 'app-producto-detalle',
  imports: [CurrencyPipe, RouterLink, EstadoStockPipe],
  templateUrl: './producto-detalle.html',
  styleUrl: './producto-detalle.css'
})
export class ProductoDetalle implements OnInit {

  private api = inject(ProductoApi);
  private categoriaApi = inject(CategoriaApi);
  private router = inject(Router);

  id = input.required<string>();

  producto = signal<Producto | null>(null);
  nombreCategoria = signal('Cargando categoría...');

  cargando = signal(true);
  eliminando = signal(false);
  error = signal<string | null>(null);
  errorEliminar = signal<string | null>(null);

  ngOnInit(): void {
    this.api.obtener(this.id()).subscribe({
      next: producto => {
        this.producto.set(producto);
        this.cargando.set(false);
        this.cargarCategoria(producto.categoriaId);
      },
      error: () => {
        this.error.set('No se pudo cargar el producto.');
        this.cargando.set(false);
      }
    });
  }

  cargarCategoria(id: string): void {
    this.categoriaApi.obtener(id).subscribe({
      next: categoria => {
        this.nombreCategoria.set(categoria.nombre);
      },
      error: () => {
        this.nombreCategoria.set('Categoría no disponible');
      }
    });
  }

  eliminar(): void {
    const producto = this.producto();

    if (!producto || this.eliminando()) return;

    if (!confirm(`¿Desea eliminar ${producto.nombre}?`)) return;

    this.eliminando.set(true);
    this.errorEliminar.set(null);

    this.api.eliminar(producto.id).subscribe({
      next: () => {
        this.router.navigate(['/productos']);
      },
      error: () => {
        this.errorEliminar.set('No se pudo eliminar el producto.');
        this.eliminando.set(false);
      }
    });
  }
}