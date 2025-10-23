# ❓ Preguntas Frecuentes (FAQ) - CRUD de Usuarios

## 🚀 Instalación y Configuración

### ¿Qué necesito para ejecutar este proyecto?

- Docker Desktop instalado
- 4GB de RAM disponibles (mínimo)
- Puertos 4200, 5000 y 5432 disponibles
- Windows con PowerShell

### ¿Cómo inicio el proyecto?

```powershell
# Opción 1: Usando el script de inicio
.\iniciar.ps1

# Opción 2: Manualmente
docker-compose up --build
```

### ¿Cuánto tiempo tarda en iniciar?

- Primera vez: 3-5 minutos (descarga imágenes y construye)
- Siguientes veces: 30-60 segundos

### ¿Cómo sé que todo está funcionando?

Verifica el estado con:

```powershell
docker-compose ps
```

Todos los servicios deben mostrar "Up".

---

## 🌐 Acceso y URLs

### ¿Cuál es la URL del frontend?

http://localhost:4200

### ¿Cuál es la URL del backend?

http://localhost:5000

### ¿Puedo cambiar los puertos?

Sí, edita `docker-compose.yml`:

```yaml
ports:
  - "PUERTO_EXTERNO:PUERTO_INTERNO"
```

### No puedo acceder a localhost

Intenta con `127.0.0.1` en lugar de `localhost`.

---

## 🔧 Problemas Comunes

### Error: "port is already allocated"

**Problema**: El puerto está en uso por otra aplicación.

**Solución**:

```powershell
# Ver qué está usando el puerto
netstat -ano | findstr :4200

# Cambiar el puerto en docker-compose.yml
ports:
  - "4201:4200"  # Cambia el primer número
```

### Error: "Cannot connect to database"

**Problema**: La base de datos no está lista o las credenciales son incorrectas.

**Soluciones**:

1. Verifica `database.env`:

   ```env
   DB_USER=admin
   DB_PASSWORD=mi_pass_seguro_123
   DB_NAME=moises_db
   ```

2. Reinicia los servicios:

   ```powershell
   docker-compose down
   docker-compose up --build
   ```

3. Verifica logs del contenedor de BD:
   ```powershell
   docker logs db-container-moises
   ```

### Error: "CORS policy error"

**Problema**: El backend no permite peticiones del frontend.

**Verificación**:

- Revisa que `cors` esté habilitado en `server.js`
- La URL en `data.service.ts` debe coincidir con el backend

### La tabla no muestra datos

**Posibles causas**:

1. Backend no está corriendo
2. Base de datos vacía (normal en primera ejecución)
3. Error de conexión frontend-backend

**Solución**:

1. Verifica logs:

   ```powershell
   docker-compose logs api-franco
   ```

2. Prueba crear un usuario manualmente

3. Verifica la consola del navegador (F12)

### Frontend muestra pantalla en blanco

**Soluciones**:

1. Limpia caché del navegador (Ctrl+F5)
2. Verifica logs:
   ```powershell
   docker logs frontend-container-moises
   ```
3. Reconstruye el contenedor:
   ```powershell
   docker-compose up --build frontend-moises
   ```

---

## 💾 Base de Datos

### ¿Cómo accedo a la base de datos directamente?

```powershell
docker exec -it db-container-moises psql -U admin -d moises_db
```

Luego puedes ejecutar queries SQL:

```sql
SELECT * FROM usuarios;
```

### ¿Cómo inserto datos de prueba?

**Opción 1**: Usando la interfaz web (recomendado)

**Opción 2**: Desde PostgreSQL

```powershell
docker exec -it db-container-moises psql -U admin -d moises_db
```

```sql
INSERT INTO usuarios (nombre, email, edad) VALUES
  ('Test User', 'test@ejemplo.com', 25);
```

**Opción 3**: Usando el archivo SQL

```powershell
docker exec -i db-container-moises psql -U admin -d moises_db < backend/src/test-data.sql
```

### ¿Los datos persisten al detener Docker?

Sí, los datos se guardan en un volumen Docker llamado `moises-pg-data`.

### ¿Cómo borro todos los datos?

```powershell
# Detener servicios
docker-compose down

# Eliminar volumen
docker volume rm moises-pg-data

# Reiniciar
docker-compose up --build
```

### ¿Cómo hago backup de la base de datos?

```powershell
docker exec db-container-moises pg_dump -U admin moises_db > backup.sql
```

Para restaurar:

```powershell
docker exec -i db-container-moises psql -U admin -d moises_db < backup.sql
```

---

## 📝 Uso de la Aplicación

### ¿Qué campos son obligatorios?

- **Nombre**: Obligatorio
- **Email**: Obligatorio y debe ser único
- **Edad**: Opcional

### ¿Puedo usar el mismo email dos veces?

No, cada email debe ser único. Si intentas duplicar, verás un error.

### ¿Cómo edito un usuario?

1. Click en el botón "✏️ Editar"
2. Modifica los campos
3. Click en "Actualizar Usuario"

### ¿Puedo cancelar una edición?

Sí, click en el botón "Cancelar" que aparece en modo edición.

### ¿Hay confirmación antes de eliminar?

Sí, aparece un diálogo de confirmación.

### ¿Puedo ordenar la tabla?

Actualmente no, los usuarios se ordenan por ID ascendente.

### ¿Hay límite de usuarios?

No hay límite en la aplicación, pero el rendimiento depende de tu hardware.

---

## 🧪 Testing y Desarrollo

### ¿Cómo pruebo la API sin el frontend?

Usa `API_TESTS.http` con la extensión REST Client de VS Code, o usa Postman/Insomnia.

### ¿Cómo veo los logs?

```powershell
# Todos los servicios
docker-compose logs -f

# Solo backend
docker-compose logs -f api-franco

# Solo frontend
docker-compose logs -f frontend-moises

# Solo base de datos
docker-compose logs -f db-postgres-moises
```

### ¿Puedo ejecutar sin Docker?

Sí, pero necesitas instalar Node.js y PostgreSQL localmente.

**Backend**:

```powershell
cd backend
npm install
# Configura variables de entorno
node server.js
```

**Frontend**:

```powershell
cd frontend
npm install
ng serve
```

### ¿Cómo depuro el código?

- **Backend**: Agrega `console.log()` y revisa logs
- **Frontend**: Usa las DevTools del navegador (F12)
- **Base de datos**: Conecta con pgAdmin o DBeaver

---

## 🔒 Seguridad

### ¿Es segura la contraseña por defecto?

No, es solo para desarrollo. En producción:

1. Cambia `database.env`
2. Usa contraseñas fuertes
3. No subas `database.env` a Git

### ¿Hay autenticación en la API?

No, es un CRUD básico. Para producción, implementa JWT o similar.

### ¿Puedo exponerlo a Internet?

No se recomienda sin:

- Autenticación
- HTTPS
- Rate limiting
- Validaciones adicionales
- Firewall

---

## 🚢 Deployment

### ¿Puedo desplegarlo en un servidor?

Sí, necesitas:

1. Servidor con Docker instalado
2. Configurar variables de entorno
3. Configurar DNS/dominio
4. Configurar HTTPS (Let's Encrypt)
5. Cambiar URL del API en el frontend

### ¿Funciona en AWS/Azure/GCP?

Sí, puedes usar:

- **AWS**: EC2, ECS, o Elastic Beanstalk
- **Azure**: App Service o AKS
- **GCP**: Compute Engine o GKE

### ¿Cómo cambio la URL del backend en Docker?

Edita `frontend/src/app/data.service.ts`:

```typescript
private apiUrl = 'http://api-franco:5000/api';  // Para Docker Compose
```

---

## 📚 Extensiones y Mejoras

### ¿Puedo agregar más campos?

Sí, modifica:

1. **Backend**: `server.js` (tabla y endpoints)
2. **Frontend**: `data.service.ts` (interfaz) y componente

### ¿Puedo agregar paginación?

Sí, implementa:

- Backend: LIMIT y OFFSET en queries
- Frontend: Componente de paginación

### ¿Puedo agregar búsqueda?

Sí, agrega:

- Backend: Query con LIKE
- Frontend: Input de búsqueda

### ¿Hay otras funcionalidades planeadas?

Revisa `README.md` en la sección "Próximos Pasos".

---

## 🆘 Obtener Ayuda

### Los logs muestran errores

1. Copia el error completo
2. Busca en Google o Stack Overflow
3. Revisa la documentación de Docker

### Quiero reportar un bug

Verifica primero:

- Versión de Docker
- Sistema operativo
- Logs completos
- Pasos para reproducir

### ¿Dónde encuentro más información?

- `README.md` - Información general
- `CRUD_USUARIOS.md` - Guía del CRUD
- `IMPLEMENTACION.md` - Detalles técnicos
- `GUIA_VISUAL.md` - Guía visual

---

## 📊 Performance

### La aplicación está lenta

**Posibles causas**:

1. Muchos logs en Docker
2. Poco RAM disponible
3. Muchos datos en la BD

**Soluciones**:

```powershell
# Limpia logs
docker-compose down
docker system prune

# Asigna más recursos a Docker Desktop
# Settings > Resources > Advanced
```

### ¿Cuánta RAM necesito?

- Mínimo: 4GB
- Recomendado: 8GB
- Óptimo: 16GB+

---

## 🔄 Updates

### ¿Cómo actualizo el código?

```powershell
# Detener
docker-compose down

# Modificar archivos

# Reconstruir y reiniciar
docker-compose up --build
```

### ¿Los cambios requieren reconstruir?

- **Backend/Frontend code**: Sí
- **Docker-compose.yml**: Sí
- **database.env**: Sí, y reiniciar

---

## 🎓 Aprendizaje

### ¿Es un buen proyecto para aprender?

Sí, cubre:

- Docker y Docker Compose
- API REST con Node.js
- Frontend con Angular
- PostgreSQL
- CRUD completo

### ¿Qué tecnologías debo conocer?

- JavaScript/TypeScript básico
- Docker básico
- HTTP/REST concepts
- SQL básico

### ¿Hay tutoriales adicionales?

Revisa:

- [Docker Docs](https://docs.docker.com/)
- [Angular Docs](https://angular.io/docs)
- [Node.js Docs](https://nodejs.org/docs/)
- [PostgreSQL Docs](https://www.postgresql.org/docs/)

---

**¿Más preguntas?** Revisa la documentación en los archivos `.md` del proyecto.
