-- Script de prueba para el CRUD de Usuarios
-- Este script contiene datos de ejemplo para probar la funcionalidad

-- La tabla se crea automáticamente, pero aquí está la estructura para referencia:
/*
CREATE TABLE IF NOT EXISTS usuarios (
  id SERIAL PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  edad INTEGER,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
*/

-- Insertar usuarios de ejemplo
INSERT INTO usuarios (nombre, email, edad) VALUES
  ('Ana García López', 'ana.garcia@ejemplo.com', 28),
  ('Carlos Rodríguez Martínez', 'carlos.rodriguez@ejemplo.com', 35),
  ('María Fernández Silva', 'maria.fernandez@ejemplo.com', 24),
  ('José Luis Pérez Torres', 'jose.perez@ejemplo.com', 42),
  ('Laura Sánchez Ruiz', 'laura.sanchez@ejemplo.com', 31);

-- Consultas útiles para pruebas

-- Ver todos los usuarios
SELECT * FROM usuarios ORDER BY id;

-- Ver usuarios mayores de 30 años
SELECT * FROM usuarios WHERE edad > 30 ORDER BY edad DESC;

-- Contar usuarios
SELECT COUNT(*) as total_usuarios FROM usuarios;

-- Buscar usuario por email
SELECT * FROM usuarios WHERE email = 'ana.garcia@ejemplo.com';

-- Actualizar edad de un usuario
-- UPDATE usuarios SET edad = 29 WHERE email = 'ana.garcia@ejemplo.com';

-- Eliminar un usuario
-- DELETE FROM usuarios WHERE id = 1;

-- Limpiar toda la tabla (¡CUIDADO!)
-- TRUNCATE TABLE usuarios RESTART IDENTITY;
