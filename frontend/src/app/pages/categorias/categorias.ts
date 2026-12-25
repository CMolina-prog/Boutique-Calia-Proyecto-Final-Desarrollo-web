import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Categoria, EstadoCategoria } from '../../models/categoria';
import { CategoriaApi } from '../../services/categoria-api';

@Component({
  selector: 'app-categorias',
  imports: [FormsModule],
  templateUrl: './categorias.html',
  styleUrl: './categorias.css'
})
export class Categorias implements OnInit {

  private api = inject(CategoriaApi);

  categorias = signal<Categoria[]>([]);
  cargando = signal(true);
  guardando = signal(false);
  error = signal<string | null>(null);
  mensaje = signal<string | null>(null);

  idEdicion: string | null = null;
  nombre = '';
  descripcion = '';
  estado: EstadoCategoria = 'activa';

  ngOnInit(): void {
    this.cargarCategorias();
  }

  cargarCategorias(): void {
    this.cargando.set(true);

    this.api.listar().subscribe({
      next: categorias => {
        this.categorias.set(categorias);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudieron cargar las categorías.');
        this.cargando.set(false);
      }
    });
  }

  guardar(): void {
    if (this.guardando()) return;

    this.error.set(null);
    this.mensaje.set(null);

    if (!this.nombre.trim()) {
      this.error.set('El nombre de la categoría es obligatorio.');
      return;
    }

    const categoria: Omit<Categoria, 'id'> = {
      nombre: this.nombre.trim(),
      descripcion: this.descripcion.trim(),
      estado: this.estado
    };

    this.guardando.set(true);

    const peticion = this.idEdicion
      ? this.api.actualizar(this.idEdicion, categoria)
      : this.api.crear(categoria);

    peticion.subscribe({
      next: () => {
        this.mensaje.set(
          this.idEdicion
            ? 'Categoría actualizada correctamente.'
            : 'Categoría registrada correctamente.'
        );

        this.limpiarFormulario();
        this.guardando.set(false);
        this.cargarCategorias();
      },
      error: err => {
        this.error.set(
          err.error?.mensaje || 'No se pudo guardar la categoría.'
        );
        this.guardando.set(false);
      }
    });
  }

  editar(categoria: Categoria): void {
    this.idEdicion = categoria.id;
    this.nombre = categoria.nombre;
    this.descripcion = categoria.descripcion || '';
    this.estado = categoria.estado;

    this.error.set(null);
    this.mensaje.set(null);
  }

  eliminar(categoria: Categoria): void {
    if (this.guardando()) return;

    if (!confirm(`¿Desea eliminar ${categoria.nombre}?`)) return;

    this.error.set(null);
    this.mensaje.set(null);
    this.guardando.set(true);

    this.api.eliminar(categoria.id).subscribe({
      next: () => {
        if (this.idEdicion === categoria.id) {
          this.limpiarFormulario();
        }

        this.mensaje.set('Categoría eliminada correctamente.');
        this.guardando.set(false);
        this.cargarCategorias();
      },
      error: err => {
        this.error.set(
          err.error?.mensaje || 'No se pudo eliminar la categoría.'
        );
        this.guardando.set(false);
      }
    });
  }

  limpiarFormulario(): void {
    this.idEdicion = null;
    this.nombre = '';
    this.descripcion = '';
    this.estado = 'activa';
  }
}