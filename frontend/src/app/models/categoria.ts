import type { Identificable } from './identificable.js';

export type EstadoCategoria = 'activa' | 'inactiva';

export interface Categoria extends Identificable {
  nombre: string;
  estado: EstadoCategoria;
  descripcion?: string;
}