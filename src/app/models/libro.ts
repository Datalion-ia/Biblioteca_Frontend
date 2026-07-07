export interface Libro {
  id: number;
  titulo: string;
  anio: number;
  categoriaId: number;
  autorId: number;
  categoriaNombre?: string;
  autorNombre?: string;
}
