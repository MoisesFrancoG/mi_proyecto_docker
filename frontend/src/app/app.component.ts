import { Component, OnInit } from '@angular/core';
import { DataService, Usuario } from './data.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  title = 'Gestión de Usuarios';
  name = '';
  usuarios: Usuario[] = [];
  usuarioActual: Usuario = { nombre: '', email: '', edad: undefined };
  modoEdicion: boolean = false;
  idEdicion: number | null = null;
  mensaje: string = '';
  loading: boolean = false;

  constructor(private dataService: DataService) {}

  ngOnInit(): void {
    this.cargarUsuarios();
    this.cargarNombre();
  }

  cargarNombre(): void {
    this.dataService.getMiNombre().subscribe({
      next: (data) => {
        this.name = data.nombre_completo;
        console.log('Nombre cargado:', this.name);
      },
      error: (error) => {
        console.error('Error al cargar nombre:', error);
      },
    });
  }

  cargarUsuarios(): void {
    this.loading = true;
    this.dataService.getUsuarios().subscribe({
      next: (data) => {
        this.usuarios = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Error al cargar usuarios:', error);
        this.mostrarMensaje('Error al cargar usuarios', 'error');
        this.loading = false;
      },
    });
  }

  guardarUsuario(): void {
    // Validación básica
    if (!this.usuarioActual.nombre || !this.usuarioActual.email) {
      this.mostrarMensaje('Nombre y email son obligatorios', 'error');
      return;
    }

    this.loading = true;

    if (this.modoEdicion && this.idEdicion) {
      // Actualizar usuario existente
      this.dataService
        .updateUsuario(this.idEdicion, this.usuarioActual)
        .subscribe({
          next: (data) => {
            this.mostrarMensaje('Usuario actualizado exitosamente', 'success');
            this.cargarUsuarios();
            this.cancelarEdicion();
            this.loading = false;
          },
          error: (error) => {
            console.error('Error al actualizar usuario:', error);
            this.mostrarMensaje(
              error.error?.error || 'Error al actualizar usuario',
              'error'
            );
            this.loading = false;
          },
        });
    } else {
      // Crear nuevo usuario
      this.dataService.createUsuario(this.usuarioActual).subscribe({
        next: (data) => {
          this.mostrarMensaje('Usuario creado exitosamente', 'success');
          this.cargarUsuarios();
          this.limpiarFormulario();
          this.loading = false;
        },
        error: (error) => {
          console.error('Error al crear usuario:', error);
          this.mostrarMensaje(
            error.error?.error || 'Error al crear usuario',
            'error'
          );
          this.loading = false;
        },
      });
    }
  }

  editarUsuario(usuario: Usuario): void {
    this.modoEdicion = true;
    this.idEdicion = usuario.id!;
    this.usuarioActual = { ...usuario }; // Clonar objeto para evitar modificación directa
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  eliminarUsuario(id: number): void {
    if (confirm('¿Estás seguro de que deseas eliminar este usuario?')) {
      this.loading = true;
      this.dataService.deleteUsuario(id).subscribe({
        next: (data) => {
          this.mostrarMensaje('Usuario eliminado exitosamente', 'success');
          this.cargarUsuarios();
          this.loading = false;
        },
        error: (error) => {
          console.error('Error al eliminar usuario:', error);
          this.mostrarMensaje('Error al eliminar usuario', 'error');
          this.loading = false;
        },
      });
    }
  }

  cancelarEdicion(): void {
    this.modoEdicion = false;
    this.idEdicion = null;
    this.limpiarFormulario();
  }

  limpiarFormulario(): void {
    this.usuarioActual = { nombre: '', email: '', edad: undefined };
  }

  mostrarMensaje(texto: string, tipo: string): void {
    this.mensaje = texto;
    setTimeout(() => {
      this.mensaje = '';
    }, 3000);
  }
}
