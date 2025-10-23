import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Usuario {
  id?: number;
  nombre: string;
  email: string;
  edad?: number;
  created_at?: string;
}

@Injectable({
  providedIn: 'root',
})
export class DataService {
  // Esta URL funciona *dentro* de Docker Compose.
  // Cuando lo subas a EC2, tendrás que cambiarla.
  // Veremos eso en la sección de despliegue.
  //private apiUrl = 'http://api-franco:5000/api';

  // Para desarrollo local (sin Docker), usarías:
  private apiUrl = 'http://localhost:5000/api';

  constructor(private http: HttpClient) {}

  // --- CRUD de Usuarios ---

  // Obtener todos los usuarios
  getUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(`${this.apiUrl}/usuarios`);
  }

  // Obtener un usuario por ID
  getUsuario(id: number): Observable<Usuario> {
    return this.http.get<Usuario>(`${this.apiUrl}/usuarios/${id}`);
  }

  // Crear un nuevo usuario
  createUsuario(usuario: Usuario): Observable<Usuario> {
    return this.http.post<Usuario>(`${this.apiUrl}/usuarios`, usuario);
  }

  // Actualizar un usuario existente
  updateUsuario(id: number, usuario: Usuario): Observable<Usuario> {
    return this.http.put<Usuario>(`${this.apiUrl}/usuarios/${id}`, usuario);
  }

  // Eliminar un usuario
  deleteUsuario(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/usuarios/${id}`);
  }

  // Llama al endpoint con tu apellido
  getMiNombre() {
    return this.http.get<any>(`${this.apiUrl}/franco`);
  }
}
