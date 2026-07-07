export interface Prestamo {
  id: number;
  nombrePrestatario: string;
  fechaPrestamo: string;
  fechaDevolucion: string | null;
  libroId: number;
  
  libroTitulo?: string;
}
