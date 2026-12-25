import type { Identificable } from './identificable.js';

export type TipoProducto = 'prenda' | 'accesorio';
export interface Producto extends Identificable {
  readonly id: number;
  nombre: string;
  precioBase: number;
  stock: number;
  categoriaId: number;
  tipo: TipoProducto;
  descripcion?: string; // Propiedad opcional
}
