import type { Producto } from './models/producto.js';
import type { Categoria } from './models/categoria.js';
import type { Venta } from './models/venta.js';
import { Repositorio } from './utils/repositorio.js';
import { precioFinal } from './utils/precios.js';
import {
  productosConStockBajo, valorInventario, categoriasActivas,
  contarProductosPorCategoria, ventasPorEstado,
  ingresosPorVentasPagadas, registrarVenta
} from './utils/reglas.js';

const inventario = new Repositorio<Producto>();
const categorias = new Repositorio<Categoria>();
const ventas = new Repositorio<Venta>();

// Cinco productos, cinco categorías y cinco ventas de prueba.
const productosEjemplo: Producto[] = [
  { id: 1, nombre: 'Blusa floral', precioBase: 8500, stock: 10, categoriaId: 1, tipo: 'prenda', descripcion: 'Talla M' },
  { id: 2, nombre: 'Pantalón recto', precioBase: 12000, stock: 4, categoriaId: 2, tipo: 'prenda' },
  { id: 3, nombre: 'Vestido midi', precioBase: 18000, stock: 5, categoriaId: 3, tipo: 'prenda' },
  { id: 4, nombre: 'Bolso pequeño', precioBase: 9500, stock: 6, categoriaId: 4, tipo: 'accesorio' },
  { id: 5, nombre: 'Collar dorado', precioBase: 4500, stock: 12, categoriaId: 5, tipo: 'accesorio' },
];
const categoriasEjemplo: Categoria[] = [
  { id: 1, nombre: 'Blusas', estado: 'activa' },
  { id: 2, nombre: 'Pantalones', estado: 'activa' },
  { id: 3, nombre: 'Vestidos', estado: 'activa' },
  { id: 4, nombre: 'Bolsos', estado: 'activa' },
  { id: 5, nombre: 'Joyería', estado: 'inactiva' },
];
const ventasEjemplo: Venta[] = [
  { id: 1, productoId: 1, cantidad: 2, estado: 'pagada', fecha: '2026-11-01' },
  { id: 2, productoId: 2, cantidad: 1, estado: 'pendiente', fecha: '2026-11-02' },
  { id: 3, productoId: 3, cantidad: 1, estado: 'pagada', fecha: '2026-11-03' },
  { id: 4, productoId: 4, cantidad: 2, estado: 'cancelada', fecha: '2026-11-04' },
  { id: 5, productoId: 5, cantidad: 3, estado: 'pagada', fecha: '2026-11-05' },
];
productosEjemplo.forEach((p) => inventario.agregar(p));
categoriasEjemplo.forEach((c) => categorias.agregar(c));
ventasEjemplo.forEach((v) => ventas.agregar(v));
const todos = inventario.listar();
const listaCategorias = categorias.listar();
const listaVentas = ventas.listar();
console.log('=== BOUTIQUE CALIA / DEMOSTRACIÓN DE REGLAS ===');
console.log(`Entidades: ${todos.length} productos, ${listaCategorias.length} categorías, ${listaVentas.length} ventas`);
console.log('\nREGLAS DE PRODUCTOS');
console.log('Stock bajo (<=5):', productosConStockBajo(todos).map((p) => p.nombre).join(', '));
console.log(`Valor total del inventario: ₡${valorInventario(todos).toFixed(2)}`);
console.log('Precio con polimorfismo:', todos.map((p) => `${p.nombre}: ₡${precioFinal(p).toFixed(2)}`).join(' | '));
console.log('\nREGLAS DE CATEGORÍAS');
console.log('Categorías activas:', categoriasActivas(listaCategorias).map((c) => c.nombre).join(', '));
console.log('Productos por categoría:', listaCategorias.map((c) => `${c.nombre}: ${contarProductosPorCategoria(c, todos)}`).join(' | '));
console.log('\nREGLAS DE VENTAS');
console.log('Ventas pagadas:', ventasPorEstado(listaVentas, 'pagada').map((v) => v.id).join(', '));
console.log(`Ingresos por ventas pagadas: ₡${ingresosPorVentasPagadas(listaVentas, todos).toFixed(2)}`);
console.log('\nREPOSITORIO GENÉRICO');
console.log('Buscar producto 4:', inventario.buscar(4)?.nombre ?? 'No encontrado');
console.log('Filtrar stock mayor que 6:', inventario.filtrar((p) => p.stock > 6).map((p) => p.nombre).join(', '));
console.log('Eliminar ID inexistente:', inventario.eliminar(99));
console.log('\nCONTROL DE STOCK AL VENDER');
const nuevaVenta: Venta = { id: 6, productoId: 1, cantidad: 2, estado: 'pagada', fecha: '2026-11-06' };
console.log('Venta validada:', registrarVenta(nuevaVenta, todos, listaVentas));
console.log('Stock de blusa después de venta:', inventario.buscar(1)?.stock);
console.log('Venta sin stock suficiente:', registrarVenta({ id: 7, productoId: 1, cantidad: 999, estado: 'pagada', fecha: '2026-11-06' }, todos, listaVentas));
