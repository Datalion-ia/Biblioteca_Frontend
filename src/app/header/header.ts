import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  titulo = 'Sistema de Gestión de Biblioteca';
  descripcion = 'Gestión de categorías, autores, libros y préstamos';
  curso = 'Desarrollo de Aplicaciones Web Avanzado';
}
