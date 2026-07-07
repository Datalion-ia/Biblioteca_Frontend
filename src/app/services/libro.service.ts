import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Libro } from '../models/libro';

@Injectable({
  providedIn: 'root',
})
export class LibroService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5082/api/libros';

  obtenerLibros(): Observable<Libro[]> {
    return this.http.get<Libro[]>(this.apiUrl);
  }

  agregarLibro(libro: Omit<Libro, 'id'>): Observable<Libro> {
    return this.http.post<Libro>(this.apiUrl, libro);
  }

  actualizarLibro(id: number, libro: Omit<Libro, 'id'>) {
    return this.http.put(`${this.apiUrl}/${id}`, libro);
  }

  eliminarLibro(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
