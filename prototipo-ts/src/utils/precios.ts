import type { Producto } from '../models/producto.js';

// Abstracción y polimorfismo: cada tipo calcula el precio a su manera.
export abstract class PoliticaPrecio {
  abstract calcular(precioBase: number): number;
}

export class PrecioPrenda extends PoliticaPrecio {
  override calcular(precioBase: number): number {
    return precioBase * 1.13;
  }
}

export class PrecioAccesorio extends PoliticaPrecio {
  override calcular(precioBase: number): number {
    return precioBase * 1.08;
  }
}

export function precioFinal(producto: Producto): number {
  // Los porcentajes son recargos de ejemplo, no un cálculo tributario.
  const politica: PoliticaPrecio = producto.tipo === 'prenda'
    ? new PrecioPrenda() : new PrecioAccesorio();
  return politica.calcular(producto.precioBase);
}
