# CRUD de Usuarios - Guía de Uso

## 📋 Descripción

Sistema completo de gestión de usuarios (CRUD) implementado con:

- **Backend**: Node.js + Express + PostgreSQL
- **Frontend**: Angular
- **Infraestructura**: Docker Compose

## 🚀 Funcionalidades Implementadas

### Backend (API REST)

✅ **GET** `/api/usuarios` - Listar todos los usuarios
✅ **GET** `/api/usuarios/:id` - Obtener un usuario específico
✅ **POST** `/api/usuarios` - Crear un nuevo usuario
✅ **PUT** `/api/usuarios/:id` - Actualizar un usuario existente
✅ **DELETE** `/api/usuarios/:id` - Eliminar un usuario

### Frontend (Angular)

✅ Formulario para crear/editar usuarios
✅ Tabla con listado de todos los usuarios
✅ Botones para editar y eliminar usuarios
✅ Validaciones de campos obligatorios
✅ Mensajes de confirmación y error
✅ Diseño responsive y moderno

## 📁 Estructura de Datos

### Tabla de Usuarios (PostgreSQL)

```sql
CREATE TABLE usuarios (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  edad INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Modelo de Usuario (TypeScript)

```typescript
interface Usuario {
  id?: number;
  nombre: string;
  email: string;
  edad?: number;
  created_at?: string;
}
```

## 🔧 Instrucciones de Uso

### 1. Iniciar el Proyecto con Docker

```powershell
# Construir e iniciar todos los servicios
docker-compose up --build

# O en modo detached (segundo plano)
docker-compose up -d --build
```

### 2. Acceder a las Aplicaciones

- **Frontend**: http://localhost:4200
- **Backend API**: http://localhost:5000
- **Base de Datos**: localhost:5432

### 3. Usar la Interfaz Web

1. **Crear Usuario**:

   - Completa el formulario con nombre y email (obligatorios)
   - La edad es opcional
   - Haz clic en "Crear Usuario"

2. **Editar Usuario**:

   - Haz clic en el botón "✏️ Editar" de cualquier usuario
   - Modifica los campos necesarios
   - Haz clic en "Actualizar Usuario"

3. **Eliminar Usuario**:
   - Haz clic en el botón "🗑️ Eliminar"
   - Confirma la acción en el diálogo

## 🧪 Probar la API con cURL o Postman

### Crear un usuario

```powershell
curl -X POST http://localhost:5000/api/usuarios `
  -H "Content-Type: application/json" `
  -d '{\"nombre\":\"Juan Pérez\",\"email\":\"juan@ejemplo.com\",\"edad\":30}'
```

### Listar todos los usuarios

```powershell
curl http://localhost:5000/api/usuarios
```

### Obtener un usuario específico

```powershell
curl http://localhost:5000/api/usuarios/1
```

### Actualizar un usuario

```powershell
curl -X PUT http://localhost:5000/api/usuarios/1 `
  -H "Content-Type: application/json" `
  -d '{\"nombre\":\"Juan Pérez Actualizado\",\"email\":\"juan@ejemplo.com\",\"edad\":31}'
```

### Eliminar un usuario

```powershell
curl -X DELETE http://localhost:5000/api/usuarios/1
```

## 🛠️ Desarrollo Local (Sin Docker)

### Backend

```powershell
cd backend
npm install
# Configura las variables de entorno en database.env
node server.js
```

### Frontend

```powershell
cd frontend
npm install
ng serve
```

## 📝 Variables de Entorno

Asegúrate de tener configurado el archivo `database.env` en la raíz del proyecto:

```env
DB_USER=tu_usuario
DB_NAME=tu_base_de_datos
DB_PASSWORD=tu_contraseña
POSTGRES_USER=tu_usuario
POSTGRES_DB=tu_base_de_datos
POSTGRES_PASSWORD=tu_contraseña
```

## ⚠️ Notas Importantes

1. **Validaciones**:

   - El email debe ser único en la base de datos
   - Nombre y email son campos obligatorios
   - La edad debe ser un número positivo

2. **Inicialización Automática**:

   - La tabla de usuarios se crea automáticamente al iniciar el backend
   - No es necesario ejecutar scripts SQL manualmente

3. **Cambio de URL para Docker**:
   - En desarrollo local: `http://localhost:5000/api`
   - En Docker Compose: `http://api-franco:5000/api`
   - La URL actual está configurada para desarrollo local

## 🐛 Solución de Problemas

### El frontend no conecta con el backend

- Verifica que ambos servicios estén corriendo
- Revisa la URL en `data.service.ts`

### Error al crear usuario (email duplicado)

- Cada email debe ser único
- Intenta con un email diferente

### La tabla no se crea automáticamente

- Revisa los logs del contenedor backend: `docker logs api-container-franco`
- Verifica las credenciales de la base de datos

## 🎨 Características de la Interfaz

- ✨ Diseño moderno y limpio
- 📱 Totalmente responsive
- 🎯 Validaciones en tiempo real
- 💬 Mensajes de éxito y error
- 🔄 Actualización automática de la lista
- ⌨️ Formularios intuitivos

## 👤 Autor

Moises Franco Gutierrez
