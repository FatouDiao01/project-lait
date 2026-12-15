# ---- BUILD STAGE ----
FROM node:20 AS build
WORKDIR /app

# Copier les fichiers de dépendances
COPY package*.json ./

# Installer les dépendances
RUN npm ci --include=dev

# Copier les fichiers du projet
COPY index.html .
COPY vite.config.ts .
COPY tsconfig.json .
COPY tsconfig.app.json .
COPY tsconfig.node.json .
COPY postcss.config.js .
COPY tailwind.config.js .
COPY eslint.config.js .

COPY src ./src

# Build Vite
RUN npm run build

# ---- NGINX STAGE ----
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80