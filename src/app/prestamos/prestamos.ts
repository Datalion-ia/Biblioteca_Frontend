import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PrestamoService } from '../services/prestamo.service';
import { LibroService } from '../services/libro.service';
import { Prestamo } from '../models/prestamo';
import { Libro } from '../models/libro';

@Component({
  selector: 'app-prestamos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './prestamos.html',
  styleUrl: './prestamos.css',
})
export class Prestamos implements OnInit {
  private prestamoService = inject(PrestamoService);
  private libroService = inject(LibroService);

  prestamos: Prestamo[] = [];
  libros: Libro[] = []; 
  errorMensaje: string = '';

  mostrarFormulario: boolean = false;

  nuevoNombrePrestatario: string = '';
  nuevaFechaPrestamo: string = '';
  nuevaFechaDevolucion: string = '';
  nuevoLibroId: number | null = null;
  prestamoEditandoId: number | null = null;

  ngOnInit(): void {
    this.cargarPrestamos();
    this.cargarLibros();
  }

  abrirFormularioNuevo(): void {
    this.limpiarFormulario();
    this.mostrarFormulario = true;
  }

  cargarPrestamos(): void {
    this.prestamoService.obtenerPrestamos().subscribe({
      next: (data) => {
        this.prestamos = data;
      },
      error: () => {
        this.errorMensaje = 'No se pudieron cargar los préstamos';
      },
    });
  }

  cargarLibros(): void {
    this.libroService.obtenerLibros().subscribe({
      next: (data) => {
        this.libros = data;
      },
    });
  }

  guardarPrestamo(): void {
    if (!this.nuevoNombrePrestatario.trim()) {
      this.errorMensaje = 'El nombre del prestatario es obligatorio.';
      return;
    }
    if (!this.nuevaFechaPrestamo) {
      this.errorMensaje = 'La fecha de préstamo es obligatoria.';
      return;
    }
    if (this.nuevoLibroId === null) {
      this.errorMensaje = 'Debe seleccionar un libro.';
      return;
    }

    const prestamo = {
      nombrePrestatario: this.nuevoNombrePrestatario,
      fechaPrestamo: this.nuevaFechaPrestamo,
      fechaDevolucion: this.nuevaFechaDevolucion ? this.nuevaFechaDevolucion : null,
      libroId: this.nuevoLibroId,
    };

    if (this.prestamoEditandoId === null) {
      this.prestamoService.agregarPrestamo(prestamo).subscribe({
        next: () => {
          this.limpiarFormulario();
          this.cargarPrestamos();
        },
        error: () => {
          this.errorMensaje = 'No se pudo agregar el préstamo';
        },
      });
    } else {
      this.prestamoService.actualizarPrestamo(this.prestamoEditandoId, prestamo).subscribe({
        next: () => {
          this.limpiarFormulario();
          this.cargarPrestamos();
        },
        error: () => {
          this.errorMensaje = 'No se pudo actualizar el préstamo';
        },
      });
    }
  }

  editarPrestamo(prestamo: Prestamo): void {
    this.prestamoEditandoId = prestamo.id;
    this.nuevoNombrePrestatario = prestamo.nombrePrestatario;
    this.nuevaFechaPrestamo = prestamo.fechaPrestamo ? prestamo.fechaPrestamo.substring(0, 10) : '';
    this.nuevaFechaDevolucion = prestamo.fechaDevolucion
      ? prestamo.fechaDevolucion.substring(0, 10)
      : '';
    this.nuevoLibroId = prestamo.libroId;
    this.mostrarFormulario = true;
  }

  eliminarPrestamo(id: number): void {
    const confirmar = confirm('¿Está seguro de eliminar este préstamo?');
    if (!confirmar) {
      return;
    }
    this.prestamoService.eliminarPrestamo(id).subscribe({
      next: () => {
        this.cargarPrestamos();
      },
      error: () => {
        this.errorMensaje = 'No se pudo eliminar el préstamo';
      },
    });
  }

  limpiarFormulario(): void {
    this.nuevoNombrePrestatario = '';
    this.nuevaFechaPrestamo = '';
    this.nuevaFechaDevolucion = '';
    this.nuevoLibroId = null;
    this.prestamoEditandoId = null;
    this.errorMensaje = '';
    this.mostrarFormulario = false; // Oculta el formulario
  }
}
