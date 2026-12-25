import type { Identificable } from './identificable.js';

export type EstadoVenta = 'pendiente' | 'pagada' | 'cancelada';

export interface Venta extends Identificable {
  productoId: string;
  cantidad: number;
  estado: EstadoVenta;
  fecha: string;
  observacion?: string;
}