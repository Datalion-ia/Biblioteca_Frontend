import { Routes } from '@angular/router';
import { Categorias } from './categorias/categorias';
import { Autores } from './autores/autores';
import { Libros } from './libros/libros';
import { Prestamos } from './prestamos/prestamos';

export const routes: Routes = [
  { path: '', redirectTo: 'categorias', pathMatch: 'full' },
  { path: 'categorias', component: Categorias },
  { path: 'autores', component: Autores },
  { path: 'libros', component: Libros },
  { path: 'prestamos', component: Prestamos },
];
