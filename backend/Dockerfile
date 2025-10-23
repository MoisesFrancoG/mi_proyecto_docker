# Usa una imagen base de Node.js LTS (Long-Term Support)
# Justificación: Es la versión estable más reciente, ideal para producción.
FROM node:18

# Establece el directorio de trabajo dentro del contenedor
WORKDIR /usr/src/app

# Copia primero los archivos de dependencias para aprovechar la caché de Docker
COPY package*.json ./

# Instala las dependencias
RUN npm install

# Copia el resto del código de tu aplicación
COPY . .

# Expone el puerto 5000 (como se solicita)
EXPOSE 5000

# El comando para iniciar la aplicación
CMD [ "node", "server.js" ]