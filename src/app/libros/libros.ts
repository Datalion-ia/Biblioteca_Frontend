import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LibroService } from '../services/libro.service';
import { CategoriaService } from '../services/categoria.service';
import { AutorService } from '../services/autor.service';
import { Libro } from '../models/libro';
import { Categoria } from '../models/categoria';
import { Autor } from '../models/autor';

@Component({
  selector: 'app-libros',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './libros.html',
  styleUrl: './libros.css',
})
export class Libros implements OnInit {
  private libroService = inject(LibroService);
  private categoriaService = inject(CategoriaService);
  private autorService = inject(AutorService);

  libros: Libro[] = [];
  categorias: Categoria[] = []; 
  autores: Autor[] = []; 
  errorMensaje: string = '';

  mostrarFormulario: boolean = false;

  nuevoTitulo: string = '';
  nuevoAnio: number | null = null;
  nuevaCategoriaId: number | null = null;
  nuevoAutorId: number | null = null;
  libroEditandoId: number | null = null;

  ngOnInit(): void {
    this.cargarLibros();
    this.cargarCategorias();
    this.cargarAutores();
  }

  abrirFormularioNuevo(): void {
    this.limpiarFormulario();
    this.mostrarFormulario = true;
  }

  cargarLibros(): void {
    this.libroService.obtenerLibros().subscribe({
      next: (data) => {
        this.libros = data;
      },
      error: () => {
        this.errorMensaje = 'No se pudieron cargar los libros';
      },
    });
  }

  cargarCategorias(): void {
    this.categoriaService.obtenerCategorias().subscribe({
      next: (data) => {
        this.categorias = data;
      },
    });
  }

  cargarAutores(): void {
    this.autorService.obtenerAutores().subscribe({
      next: (data) => {
        this.autores = data;
      },
    });
  }

  guardarLibro(): void {
    if (!this.nuevoTitulo.trim()) {
      this.errorMensaje = 'El título del libro es obligatorio.';
      return;
    }
    if (this.nuevoAnio === null) {
      this.errorMensaje = 'El año es obligatorio.';
      return;
    }
    if (this.nuevaCategoriaId === null) {
      this.errorMensaje = 'Debe seleccionar una categoría.';
      return;
    }
    if (this.nuevoAutorId === null) {
      this.errorMensaje = 'Debe seleccionar un autor.';
      return;
    }

    const libro = {
      titulo: this.nuevoTitulo,
      anio: this.nuevoAnio,
      categoriaId: this.nuevaCategoriaId,
      autorId: this.nuevoAutorId,
    };

    if (this.libroEditandoId === null) {
      this.libroService.agregarLibro(libro).subscribe({
        next: () => {
          this.limpiarFormulario();
          this.cargarLibros();
        },
        error: () => {
          this.errorMensaje = 'No se pudo agregar el libro';
        },
      });
    } else {
      this.libroService.actualizarLibro(this.libroEditandoId, libro).subscribe({
        next: () => {
          this.limpiarFormulario();
          this.cargarLibros();
        },
        error: () => {
          this.errorMensaje = 'No se pudo actualizar el libro';
        },
      });
    }
  }

  editarLibro(libro: Libro): void {
    this.libroEditandoId = libro.id;
    this.nuevoTitulo = libro.titulo;
    this.nuevoAnio = libro.anio;
    this.nuevaCategoriaId = libro.categoriaId;
    this.nuevoAutorId = libro.autorId;
    this.mostrarFormulario = true; 
  }

  eliminarLibro(id: number): void {
    const confirmar = confirm('¿Está seguro de eliminar este libro?');
    if (!confirmar) {
      return;
    }
    this.libroService.eliminarLibro(id).subscribe({
      next: () => {
        this.cargarLibros();
      },
      error: () => {
        this.errorMensaje = 'No se pudo eliminar el libro';
      },
    });
  }

  limpiarFormulario(): void {
    this.nuevoTitulo = '';
    this.nuevoAnio = null;
    this.nuevaCategoriaId = null;
    this.nuevoAutorId = null;
    this.libroEditandoId = null;
    this.errorMensaje = '';
    this.mostrarFormulario = false; 
  }
}
