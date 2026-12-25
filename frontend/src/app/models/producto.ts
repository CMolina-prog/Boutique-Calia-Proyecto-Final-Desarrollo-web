import type { Identificable } from './identificable.js';

export type TipoProducto = 'prenda' | 'accesorio';

export interface Producto extends Identificable {
  nombre: string;
  precioBase: number;
  stock: number;
  categoriaId: string;
  tipo: TipoProducto;
  descripcion?: string;
}