# --- Stage 1: Build (Compilación) ---
# Usa la misma versión de Node que el backend para consistencia
FROM node:18 AS build

WORKDIR /usr/src/app

# Copia dependencias e instala
COPY package*.json ./
RUN npm install

# Copia el resto del código y compila
COPY . .
# Asegúrate de que el 'output-path' en tu angular.json sea 'dist/[NOMBRE_PROYECTO_ANGULAR]'
RUN npm run build -- --configuration production

# --- Stage 2: Serve (Servir) ---
# Usamos una imagen 'slim' más ligera para servir
FROM node:18-slim

WORKDIR /usr/src/app

# Instala 'serve', un servidor estático simple de Node
RUN npm install -g serve

# Copia SOLO los archivos compilados del stage 'build'
COPY --from=build /usr/src/app/dist/[NOMBRE_PROYECTO_ANGULAR]/ .

# Expone el puerto 3000 (como se solicita)
EXPOSE 3000

# Comando para iniciar el servidor
# El flag '-s' es crucial para Single Page Apps (SPA) como Angular,
# redirige todos los 'not found' al index.html
CMD ["serve", "-s", ".", "-l", "3000"]