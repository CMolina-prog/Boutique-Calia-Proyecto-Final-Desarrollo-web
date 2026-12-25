import type { Identificable } from '../models/identificable.js';

// Clase genérica con restricción: solo admite entidades con identificador.
export class Repositorio<T extends Identificable> {
  private readonly registros: T[] = [];

  agregar(registro: T): void {
    if (this.buscar(registro.id)) throw new Error(`El ID ${registro.id} ya existe.`);
    this.registros.push(registro);
  }

  buscar(id: number): T | undefined {
    return this.registros.find((registro) => registro.id === id);
  }

  eliminar(id: number): boolean {
    const posicion = this.registros.findIndex((registro) => registro.id === id);
    if (posicion < 0) return false;
    this.registros.splice(posicion, 1);
    return true;
  }

  filtrar(condicion: (registro: T) => boolean): T[] {
    return this.registros.filter(condicion);
  }

  listar(): T[] {
    return [...this.registros];
  }
}
