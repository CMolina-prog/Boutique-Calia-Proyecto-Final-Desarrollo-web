import { ResumenInventario } from '../models/resumen-inventario';
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Producto } from '../models/producto';
import { Categoria } from '../models/categoria';
import { API_URL } from '../config/api.config';

type ProductoMongo = Omit<Producto, 'id'> & {
  _id: string;
};

type CategoriaMongo = Omit<Categoria, 'id'> & {
  _id: string;
};

@Injectable({
  providedIn: 'root'
})
export class ProductoApi {

  private http = inject(HttpClient);
  private url = `${API_URL}/productos`;

  // Adaptar los identificadores de MongoDB
  private adaptarProducto(producto: ProductoMongo): Producto {
    const { _id, ...datos } = producto;
    return { ...datos, id: _id };
  }

  private adaptarCategoria(categoria: CategoriaMongo): Categoria {
    const { _id, ...datos } = categoria;
    return { ...datos, id: _id };
  }

  // Listar productos
  listar(): Observable<Producto[]> {
    return this.http.get<ProductoMongo[]>(this.url).pipe(
      map(productos =>
        productos.map(producto => this.adaptarProducto(producto))
      )
    );
  }

  // Consultar producto por ID
  obtener(id: string): Observable<Producto> {
    return this.http.get<ProductoMongo>(`${this.url}/${id}`).pipe(
      map(producto => this.adaptarProducto(producto))
    );
  }

  // Crear producto
  crear(producto: Omit<Producto, 'id'>): Observable<Producto> {
    return this.http.post<ProductoMongo>(this.url, producto).pipe(
      map(resultado => this.adaptarProducto(resultado))
    );
  }

  // Actualizar producto
  actualizar(id: string, producto: Omit<Producto, 'id'>): Observable<Producto> {
    return this.http.put<ProductoMongo>(`${this.url}/${id}`, producto).pipe(
      map(resultado => this.adaptarProducto(resultado))
    );
  }

  // Eliminar producto
  eliminar(id: string): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }

  // Listar categorías
  listarCategorias(): Observable<Categoria[]> {
    return this.http.get<CategoriaMongo[]>(`${API_URL}/categorias`).pipe(
      map(categorias =>
        categorias.map(categoria => this.adaptarCategoria(categoria))
      )
    );
  }

    // Consultar resumen del inventario
  obtenerResumen(): Observable<ResumenInventario> {
    return this.http.get<ResumenInventario>(
      `${this.url}/resumen`
    );
  }
}