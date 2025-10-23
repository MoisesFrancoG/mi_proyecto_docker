# 🚀 Proyecto Docker - Microservicios

**Autor**: Moises Franco Gutierrez  
**Descripción**: Sistema de microservicios con CRUD completo de usuarios implementado con Docker Compose

## 📦 Componentes del Proyecto

### 🔧 Backend (Node.js + Express)

- API REST completa
- Conexión a PostgreSQL
- Endpoints CRUD para usuarios
- Validaciones y manejo de errores
- Puerto: **5000**

### 🎨 Frontend (Angular)

- Interfaz web moderna y responsive
- Formularios interactivos
- Tabla de usuarios con acciones
- Comunicación con API REST
- Puerto: **4200**

### 💾 Base de Datos (PostgreSQL)

- Almacenamiento persistente con volúmenes
- Tabla de usuarios con campos validados
- Puerto: **5432**

## 🌟 Funcionalidades del CRUD

✅ **Crear** nuevos usuarios con validación  
✅ **Listar** todos los usuarios en tabla interactiva  
✅ **Editar** información de usuarios existentes  
✅ **Eliminar** usuarios con confirmación  
✅ Validación de emails únicos  
✅ Campos obligatorios y opcionales  
✅ Mensajes de éxito y error

## 🚀 Inicio Rápido

### 1️⃣ Clonar o ubicarse en el proyecto

```powershell
cd c:\Users\moise\OneDrive\Escritorio\mi_proyecto_docker
```

### 2️⃣ Configurar variables de entorno

Asegúrate de tener el archivo `database.env` con las credenciales de la base de datos.

### 3️⃣ Iniciar los servicios

```powershell
docker-compose up --build
```

### 4️⃣ Acceder a las aplicaciones

- **Frontend**: http://localhost:4200
- **API Backend**: http://localhost:5000
- **Endpoint de prueba**: http://localhost:5000/api/franco

## 📚 Documentación Adicional

- **[CRUD_USUARIOS.md](CRUD_USUARIOS.md)** - Guía completa del CRUD de usuarios
- **[API_TESTS.http](API_TESTS.http)** - Ejemplos de peticiones HTTP para probar la API
- **[backend/src/test-data.sql](backend/src/test-data.sql)** - Datos de prueba para la base de datos

## 🔗 Endpoints de la API

### Usuarios

| Método | Endpoint            | Descripción                   |
| ------ | ------------------- | ----------------------------- |
| GET    | `/api/usuarios`     | Listar todos los usuarios     |
| GET    | `/api/usuarios/:id` | Obtener un usuario específico |
| POST   | `/api/usuarios`     | Crear un nuevo usuario        |
| PUT    | `/api/usuarios/:id` | Actualizar un usuario         |
| DELETE | `/api/usuarios/:id` | Eliminar un usuario           |

### Otros

| Método | Endpoint      | Descripción                           |
| ------ | ------------- | ------------------------------------- |
| GET    | `/api/franco` | Endpoint de verificación con apellido |
| GET    | `/api/items`  | Items (ejemplo anterior)              |

## 🛠️ Comandos Útiles

```powershell
# Iniciar servicios
docker-compose up

# Iniciar en segundo plano
docker-compose up -d

# Reconstruir imágenes
docker-compose up --build

# Detener servicios
docker-compose down

# Ver logs
docker-compose logs -f

# Ver logs de un servicio específico
docker-compose logs -f api-franco

# Entrar al contenedor de la base de datos
docker exec -it db-container-moises psql -U tu_usuario -d tu_base_de_datos
```

## 📋 Estructura del Proyecto

```
mi_proyecto_docker/
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   ├── server.js          # API REST con CRUD completo
│   └── src/
│       └── test-data.sql  # Datos de prueba
├── frontend/
│   ├── Dockerfile
│   ├── package.json
│   └── src/
│       └── app/
│           ├── app.component.ts      # Lógica del CRUD
│           ├── app.component.html    # Interfaz de usuario
│           ├── app.component.css     # Estilos
│           ├── data.service.ts       # Servicio HTTP
│           └── app.module.ts         # Configuración módulos
├── docker-compose.yml     # Orquestación de servicios
├── database.env          # Variables de entorno
├── CRUD_USUARIOS.md      # Documentación del CRUD
├── API_TESTS.http        # Pruebas de API
└── README.md            # Este archivo
```

## 🎯 Próximos Pasos

- [ ] Agregar paginación a la lista de usuarios
- [ ] Implementar búsqueda y filtros
- [ ] Agregar autenticación JWT
- [ ] Crear tests unitarios y de integración
- [ ] Implementar CI/CD
- [ ] Desplegar en AWS EC2

## 🐛 Troubleshooting

### Puerto ocupado

Si el puerto está en uso, cambia el puerto en `docker-compose.yml`:

```yaml
ports:
  - "4201:4200" # Cambia el primer número
```

### Error de conexión a la base de datos

Verifica que las variables en `database.env` sean correctas y que el servicio de PostgreSQL esté corriendo:

```powershell
docker-compose ps
docker-compose logs db-postgres-moises
```

### El frontend no carga datos

Verifica que el backend esté corriendo y que la URL en `data.service.ts` sea correcta.

## 📝 Licencia

Este proyecto es parte de un trabajo académico.

## 👨‍💻 Contacto

**Moises Franco Gutierrez**  
Proyecto de Microservicios con Docker

---

**Última actualización**: 22 de octubre de 2025
