import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Autor } from '../models/autor';

@Injectable({
  providedIn: 'root',
})
export class AutorService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5082/api/autores';

  obtenerAutores(): Observable<Autor[]> {
    return this.http.get<Autor[]>(this.apiUrl);
  }

  agregarAutor(autor: Omit<Autor, 'id'>): Observable<Autor> {
    return this.http.post<Autor>(this.apiUrl, autor);
  }

  actualizarAutor(id: number, autor: Omit<Autor, 'id'>) {
    return this.http.put(`${this.apiUrl}/${id}`, autor);
  }

  eliminarAutor(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
