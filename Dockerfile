
# ---- BUILD STAGE ----
FROM node:18 AS build
WORKDIR /app

# Étape 1 : copier uniquement les fichiers qui influencent les dépendances
COPY package*.json ./

# Étape 2 : installer les dépendances (dev inclus)
RUN npm ci --include=dev

# Étape 3 : copier uniquement le code nécessaire
COPY src ./src
COPY public ./public

# Étape 4 : construire le projet
RUN npm run build

# ---- NGINX STAGE ----
FROM nginx:alpine

# Copier uniquement le résultat final
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
