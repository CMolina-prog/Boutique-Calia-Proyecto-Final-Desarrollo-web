import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Producto } from '../../models/producto';
import { Categoria } from '../../models/categoria';
import { ProductoApi } from '../../services/producto-api';
import { CategoriaApi } from '../../services/categoria-api';
import { ProductoTarjeta } from '../../components/producto-tarjeta/producto-tarjeta';

@Component({
  selector: 'app-productos',
  imports: [RouterLink, ProductoTarjeta],
  templateUrl: './productos.html',
  styleUrl: './productos.css'
})
export class Productos implements OnInit {

  private api = inject(ProductoApi);
  private categoriaApi = inject(CategoriaApi);
  private router = inject(Router);

  productos = signal<Producto[]>([]);
  categorias = signal<Categoria[]>([]);

  cargando = signal(true);
  error = signal<string | null>(null);
  errorCategorias = signal<string | null>(null);

  busqueda = signal('');
  categoriaSeleccionada = signal('');

  filtrados = computed(() =>
    this.productos().filter(p => {

      const coincideNombre = p.nombre.toLowerCase().includes(
        this.busqueda().trim().toLowerCase()
      );

      const coincideCategoria =
        this.categoriaSeleccionada() === '' ||
        p.categoriaId === this.categoriaSeleccionada();

      return coincideNombre && coincideCategoria;
    })
  );

  stockBajo = computed(() =>
    this.productos().filter(p => p.stock <= 5).length
  );

  ngOnInit(): void {

    this.api.listar().subscribe({
      next: productos => {
        this.productos.set(productos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudieron cargar los productos.');
        this.cargando.set(false);
      }
    });

    this.categoriaApi.listar().subscribe({
      next: categorias => {
        this.categorias.set(categorias);
      },
      error: () => {
        this.errorCategorias.set(
          'No se pudieron cargar las categorías.'
        );
      }
    });
  }

  limpiarFiltros(): void {
    this.busqueda.set('');
    this.categoriaSeleccionada.set('');
  }

  verDetalle(id: string): void {
    this.router.navigate(['/productos', id]);
  }
}