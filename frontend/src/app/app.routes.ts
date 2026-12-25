import { Categorias } from './pages/categorias/categorias';
import { Routes } from '@angular/router';
import { Inicio } from './components/inicio/inicio';
import { Productos } from './pages/productos/productos';
import { ProductoDetalle } from './pages/producto-detalle/producto-detalle';
import { NoEncontrado } from './pages/no-encontrado/no-encontrado';


export const routes: Routes = [
  { path: 'categorias', component: Categorias, title: 'Categorías' },
  { path: '', component: Inicio, title: 'Inicio | Boutique Calia' },
  { path: 'productos', component: Productos, title: 'Inventario' },
  {
    path: 'productos/nuevo',
    loadComponent: () => import('./pages/producto-formulario/producto-formulario')
      .then(m => m.ProductoFormulario),
    title: 'Nuevo producto'
  },
  {
    path: 'productos/:id/editar',
    loadComponent: () => import('./pages/producto-formulario/producto-formulario')
      .then(m => m.ProductoFormulario),
    title: 'Editar producto'
  },
  {
    path: 'productos/:id',
    component: ProductoDetalle,
    title: 'Detalle del producto'
  },
  {
    path: '**',
    component: NoEncontrado,
    title: 'Página no encontrada'
  }
];