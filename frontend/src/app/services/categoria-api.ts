import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { Categoria } from '../models/categoria';
import { API_URL } from '../config/api.config';

type CategoriaMongo = Omit<Categoria, 'id'> & {
  _id: string;
};

@Injectable({
  providedIn: 'root'
})
export class CategoriaApi {

  private http = inject(HttpClient);
  private url = `${API_URL}/categorias`;

  private adaptarCategoria(categoria: CategoriaMongo): Categoria {
    const { _id, ...datos } = categoria;
    return { ...datos, id: _id };
  }

  listar(): Observable<Categoria[]> {
    return this.http.get<CategoriaMongo[]>(this.url).pipe(
      map(categorias =>
        categorias.map(categoria => this.adaptarCategoria(categoria))
      )
    );
  }

  obtener(id: string): Observable<Categoria> {
    return this.http.get<CategoriaMongo>(`${this.url}/${id}`).pipe(
      map(categoria => this.adaptarCategoria(categoria))
    );
  }

  crear(categoria: Omit<Categoria, 'id'>): Observable<Categoria> {
    return this.http.post<CategoriaMongo>(this.url, categoria).pipe(
      map(resultado => this.adaptarCategoria(resultado))
    );
  }

  actualizar(id: string, categoria: Omit<Categoria, 'id'>): Observable<Categoria> {
    return this.http.put<CategoriaMongo>(`${this.url}/${id}`, categoria).pipe(
      map(resultado => this.adaptarCategoria(resultado))
    );
  }

  eliminar(id: string): Observable<void> {
    return this.http.delete<void>(`${this.url}/${id}`);
  }
}