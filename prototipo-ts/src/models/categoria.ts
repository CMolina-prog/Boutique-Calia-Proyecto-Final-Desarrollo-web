import type { Identificable } from './identificable.js';

export type EstadoCategoria = 'activa' | 'inactiva';
export interface Categoria extends Identificable {
  readonly id: number;
  nombre: string;
  estado: EstadoCategoria;
  descripcion?: string;
}
