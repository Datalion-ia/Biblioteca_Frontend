import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Prestamo } from '../models/prestamo';

@Injectable({
  providedIn: 'root',
})
export class PrestamoService {
  private http = inject(HttpClient);
  private apiUrl = 'http://localhost:5082/api/prestamos';

  obtenerPrestamos(): Observable<Prestamo[]> {
    return this.http.get<Prestamo[]>(this.apiUrl);
  }

  agregarPrestamo(prestamo: Omit<Prestamo, 'id'>): Observable<Prestamo> {
    return this.http.post<Prestamo>(this.apiUrl, prestamo);
  }

  actualizarPrestamo(id: number, prestamo: Omit<Prestamo, 'id'>) {
    return this.http.put(`${this.apiUrl}/${id}`, prestamo);
  }

  eliminarPrestamo(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
