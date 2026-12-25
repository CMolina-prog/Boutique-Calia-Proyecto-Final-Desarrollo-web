import type { Producto } from '../models/producto.js';
import type { Categoria } from '../models/categoria.js';
import type { Venta } from '../models/venta.js';
import { precioFinal } from './precios.js';

// REGLAS DE PRODUCTO (2): stock bajo y valorización del inventario.
export function productosConStockBajo(productos: Producto[], maximo = 5): Producto[] {
  return productos.filter((p) => p.stock <= maximo);
}
export function valorInventario(productos: Producto[]): number {
  return productos.reduce((suma, p) => suma + p.stock * precioFinal(p), 0);
}

// REGLAS DE CATEGORÍA (2): habilitadas y conteo de productos por categoría.
export function categoriasActivas(categorias: Categoria[]): Categoria[] {
  return categorias.filter((c) => c.estado === 'activa');
}
export function contarProductosPorCategoria(categoria: Categoria, productos: Producto[]): number {
  return productos.filter((p) => p.categoriaId === categoria.id).length;
}

// REGLAS DE VENTA (2): filtro por estado y suma de ingresos pagados.
export function ventasPorEstado(ventas: Venta[], estado: Venta['estado']): Venta[] {
  return ventas.filter((v) => v.estado === estado);
}
export function ingresosPorVentasPagadas(ventas: Venta[], productos: Producto[]): number {
  return ventas.filter((v) => v.estado === 'pagada').reduce((suma, venta) => {
    const producto = productos.find((p) => p.id === venta.productoId);
    if (!producto) throw new Error(`Producto de venta ${venta.id} inexistente`);
    return suma + venta.cantidad * precioFinal(producto);
  }, 0);
}

// Regla transversal: una venta solo se registra si el producto existe y tiene stock.
export function registrarVenta(venta: Venta, productos: Producto[], ventas: Venta[]): boolean {
  const producto = productos.find((p) => p.id === venta.productoId);
  if (!producto || venta.cantidad <= 0 || venta.estado !== 'pagada'
    || venta.cantidad > producto.stock || ventas.some((v) => v.id === venta.id)) return false;
  producto.stock -= venta.cantidad;
  ventas.push(venta);
  return true;
}
