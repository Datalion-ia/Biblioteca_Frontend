import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoriaService } from '../services/categoria.service';
import { Categoria } from '../models/categoria';

@Component({
  selector: 'app-categorias',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './categorias.html',
  styleUrl: './categorias.css',
})
export class Categorias implements OnInit {
  private categoriaService = inject(CategoriaService);

  categorias: Categoria[] = [];
  errorMensaje: string = '';

  mostrarFormulario: boolean = false;

  nuevoNombre: string = '';
  nuevaDescripcion: string = '';
  categoriaEditandoId: number | null = null;

  ngOnInit(): void {
    this.cargarCategorias();
  }

  abrirFormularioNuevo(): void {
    this.limpiarFormulario();
    this.mostrarFormulario = true;
  }

  cargarCategorias(): void {
    this.categoriaService.obtenerCategorias().subscribe({
      next: (data) => {
        this.categorias = data;
      },
      error: () => {
        this.errorMensaje = 'No se pudieron cargar las categorías';
      },
    });
  }

  guardarCategoria(): void {
    if (!this.nuevoNombre.trim()) {
      this.errorMensaje = 'El nombre de la categoría es obligatorio.';
      return;
    }
    if (!this.nuevaDescripcion.trim()) {
      this.errorMensaje = 'La descripción es obligatoria.';
      return;
    }

    const categoria = {
      nombre: this.nuevoNombre,
      descripcion: this.nuevaDescripcion,
    };

    if (this.categoriaEditandoId === null) {
      this.categoriaService.agregarCategoria(categoria).subscribe({
        next: () => {
          this.limpiarFormulario();
          this.cargarCategorias();
        },
        error: () => {
          this.errorMensaje = 'No se pudo agregar la categoría';
        },
      });
    } else {
      this.categoriaService.actualizarCategoria(this.categoriaEditandoId, categoria).subscribe({
        next: () => {
          this.limpiarFormulario();
          this.cargarCategorias();
        },
        error: () => {
          this.errorMensaje = 'No se pudo actualizar la categoría';
        },
      });
    }
  }

  editarCategoria(categoria: Categoria): void {
    this.categoriaEditandoId = categoria.id;
    this.nuevoNombre = categoria.nombre;
    this.nuevaDescripcion = categoria.descripcion;
    this.mostrarFormulario = true; 
  }

  eliminarCategoria(id: number): void {
    const confirmar = confirm('¿Está seguro de eliminar esta categoría?');
    if (!confirmar) {
      return;
    }
    this.categoriaService.eliminarCategoria(id).subscribe({
      next: () => {
        this.cargarCategorias();
      },
      error: () => {
        this.errorMensaje = 'No se pudo eliminar la categoría';
      },
    });
  }

  limpiarFormulario(): void {
    this.nuevoNombre = '';
    this.nuevaDescripcion = '';
    this.categoriaEditandoId = null;
    this.errorMensaje = '';
    this.mostrarFormulario = false; 
  }
}
