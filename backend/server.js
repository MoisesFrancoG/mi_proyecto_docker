const express = require("express");
const cors = require("cors");
const { Pool } = require("pg"); // Asumiendo que usas PostgreSQL

const app = express();
app.use(cors()); // Permite peticiones desde tu frontend
app.use(express.json());

// --- 1. Conexión a la BD con Variables de Entorno ---
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: 5432,
});

// --- 2. Función de Inicialización de la BD ---
// (Aquí creamos TODAS las tablas necesarias)
const initDB = async () => {
  try {
    // Crear tabla 'usuarios'
    await pool.query(`
      CREATE TABLE IF NOT EXISTS usuarios (
        id SERIAL PRIMARY KEY,
        nombre VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        edad INTEGER,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);
    console.log("Tabla 'usuarios' creada o ya existente.");

    // --- ¡CORRECCIÓN! ---
    // Crear tabla 'items' (necesaria para tus otros endpoints)
    await pool.query(`
      CREATE TABLE IF NOT EXISTS items (
        id SERIAL PRIMARY KEY,
        nombre VARCHAR(100) NOT NULL,
        descripcion TEXT
      )
    `);
    console.log("Tabla 'items' creada o ya existente.");
  } catch (err) {
    console.error("Error al crear la(s) tabla(s):", err.message);
    // Si no se pueden crear las tablas, salimos de la aplicación
    process.exit(1); 
  }
};

// --- 3. Endpoint con tu apellido ---
app.get("/api/franco", (req, res) => {
  res.json({
    nombre_completo: "Moises Franco Gutierrez moisex",
  });
});

// --- 4. CRUD de Usuarios ---

// GET - Obtener todos los usuarios
app.get("/api/usuarios", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM usuarios ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    console.error("Error al obtener usuarios:", err);
    res.status(500).json({ error: err.message });
  }
});

// GET - Obtener un usuario por ID
app.get("/api/usuarios/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query("SELECT * FROM usuarios WHERE id = $1", [
      id,
    ]);
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error al obtener usuario:", err);
    res.status(500).json({ error: err.message });
  }
});

// POST - Crear un nuevo usuario
app.post("/api/usuarios", async (req, res) => {
  const { nombre, email, edad } = req.body;
  if (!nombre || !email) {
    return res.status(400).json({ error: "Nombre y email son obligatorios" });
  }
  try {
    const result = await pool.query(
      "INSERT INTO usuarios (nombre, email, edad) VALUES ($1, $2, $3) RETURNING *",
      [nombre, email, edad]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("Error al crear usuario:", err);
    if (err.code === "23505") {
      res.status(409).json({ error: "El email ya existe" });
    } else {
      res.status(500).json({ error: err.message });
    }
  }
});

// PUT - Actualizar un usuario existente
app.put("/api/usuarios/:id", async (req, res) => {
  const { id } = req.params;
  const { nombre, email, edad } = req.body;
  if (!nombre || !email) {
    return res.status(400).json({ error: "Nombre y email son obligatorios" });
  }
  try {
    const result = await pool.query(
      "UPDATE usuarios SET nombre = $1, email = $2, edad = $3 WHERE id = $4 RETURNING *",
      [nombre, email, edad, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }
    res.json(result.rows[0]);
  } catch (err) {
    console.error("Error al actualizar usuario:", err);
    if (err.code === "23505") {
      res.status(409).json({ error: "El email ya existe" });
    } else {
      res.status(500).json({ error: err.message });
    }
  }
});

// DELETE - Eliminar un usuario
app.delete("/api/usuarios/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(
      "DELETE FROM usuarios WHERE id = $1 RETURNING *",
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }
    res.json({
      message: "Usuario eliminado exitosamente",
      usuario: result.rows[0],
    });
  } catch (err) {
    console.error("Error al eliminar usuario:", err);
    res.status(500).json({ error: err.message });
  }
});


// --- 6. Iniciar Servidor (¡CORREGIDO!) ---
// Creamos una función 'start' asíncrona para controlar el orden
const startServer = async () => {
  try {
    // 1. Esperamos a que la BD esté lista
    await initDB();
    
    // 2. SOLO ENTONCES, iniciamos el servidor
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
      console.log(`API corriendo en el puerto ${PORT} y conectada a la BD.`);
    });
  } catch (err) {
    // Este catch es por si initDB() falla
    console.error("Error fatal al iniciar el servidor:", err);
  }
};

// Llamamos a la función principal para arrancar todo
startServer();