FROM node:18 AS build

WORKDIR /app

COPY package*.json ./

# IMPORTANT : installer aussi les devDependencies
RUN npm ci --include=dev

COPY . .

RUN npm run build

# ---- NGINX ----
FROM nginx:alpine

COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80