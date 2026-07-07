import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AutorService } from '../services/autor.service';
import { Autor } from '../models/autor';

@Component({
  selector: 'app-autores',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './autores.html',
  styleUrl: './autores.css',
})
export class Autores implements OnInit {
  private autorService = inject(AutorService);

  autores: Autor[] = [];
  errorMensaje: string = '';

  mostrarFormulario: boolean = false;

  nuevoNombre: string = '';
  nuevaNacionalidad: string = '';
  autorEditandoId: number | null = null;

  ngOnInit(): void {
    this.cargarAutores();
  }

  abrirFormularioNuevo(): void {
    this.limpiarFormulario();
    this.mostrarFormulario = true;
  }

  cargarAutores(): void {
    this.autorService.obtenerAutores().subscribe({
      next: (data) => {
        this.autores = data;
      },
      error: () => {
        this.errorMensaje = 'No se pudieron cargar los autores';
      },
    });
  }

  guardarAutor(): void {
    if (!this.nuevoNombre.trim()) {
      this.errorMensaje = 'El nombre del autor es obligatorio.';
      return;
    }
    if (!this.nuevaNacionalidad.trim()) {
      this.errorMensaje = 'La nacionalidad es obligatoria.';
      return;
    }

    const autor = {
      nombre: this.nuevoNombre,
      nacionalidad: this.nuevaNacionalidad,
    };

    if (this.autorEditandoId === null) {
      this.autorService.agregarAutor(autor).subscribe({
        next: () => {
          this.limpiarFormulario();
          this.cargarAutores();
        },
        error: () => {
          this.errorMensaje = 'No se pudo agregar el autor';
        },
      });
    } else {
      this.autorService.actualizarAutor(this.autorEditandoId, autor).subscribe({
        next: () => {
          this.limpiarFormulario();
          this.cargarAutores();
        },
        error: () => {
          this.errorMensaje = 'No se pudo actualizar el autor';
        },
      });
    }
  }

  editarAutor(autor: Autor): void {
    this.autorEditandoId = autor.id;
    this.nuevoNombre = autor.nombre;
    this.nuevaNacionalidad = autor.nacionalidad;
    this.mostrarFormulario = true; 
  }

  eliminarAutor(id: number): void {
    const confirmar = confirm('¿Está seguro de eliminar este autor?');
    if (!confirmar) {
      return;
    }
    this.autorService.eliminarAutor(id).subscribe({
      next: () => {
        this.cargarAutores();
      },
      error: () => {
        this.errorMensaje = 'No se pudo eliminar el autor';
      },
    });
  }

  limpiarFormulario(): void {
    this.nuevoNombre = '';
    this.nuevaNacionalidad = '';
    this.autorEditandoId = null;
    this.errorMensaje = '';
    this.mostrarFormulario = false; 
  }
}
