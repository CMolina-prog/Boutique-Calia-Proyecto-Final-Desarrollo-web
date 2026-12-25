import { Component, inject, signal, OnInit } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { ProductoApi } from '../../services/producto-api';
import { ResumenInventario } from '../../models/resumen-inventario';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css'
})
export class Inicio implements OnInit {

  private api = inject(ProductoApi);

  readonly nombreProyecto = 'Boutique Calia';

  readonly descripcion =
    'Un espacio para organizar las prendas y los accesorios de nuestra tienda.';

  resumen = signal<ResumenInventario | null>(null);
  cargando = signal(true);
  error = signal<string | null>(null);

  ngOnInit(): void {
    this.cargarResumen();
  }

  cargarResumen(): void {
    this.cargando.set(true);
    this.error.set(null);

    this.api.obtenerResumen().subscribe({
      next: datos => {
        this.resumen.set(datos);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se pudo cargar el resumen del inventario.');
        this.cargando.set(false);
      }
    });
  }
}