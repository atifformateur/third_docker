# Étape 1 : build de l'application React avec Node + Vite
FROM node:20-alpine AS build

# Dossier de travail dans l'image
WORKDIR /app

# Copie des fichiers de configuration (package.json, etc.)
COPY package.json vite.config.mts index.html ./
COPY src ./src

# Installation des dépendances et build de l'application pour la production
RUN npm install && npm run build

# Étape 2 : image finale légère avec nginx pour servir les fichiers statiques
FROM nginx:alpine AS runtime

# Suppression de la page par défaut de nginx
RUN rm -rf /usr/share/nginx/html/*

# Copie du build Vite (dossier dist) dans le dossier servi par nginx
COPY --from=build /app/dist /usr/share/nginx/html

# Port exposé à l'intérieur du conteneur
EXPOSE 80

# La commande par défaut de l'image nginx démarre déjà le serveur web,
# il n'est donc pas nécessaire de spécifier CMD ou ENTRYPOINT.

