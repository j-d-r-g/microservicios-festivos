# 1. Imagen base
FROM node:18

# 2. Carpeta de trabajo
WORKDIR /app

# 3. Copiar dependencias
COPY package*.json ./

# 4. Instalar dependencias
RUN npm install

# 5. Copiar el resto del proyecto
COPY . .

# 6. Exponer puerto
EXPOSE 3000

# 7. Ejecutar la app
CMD ["node", "server.js"]