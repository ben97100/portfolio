# --- Étape 1: Build de l'application React ---
FROM node:22-alpine AS build

# Définir le répertoire de travail
WORKDIR /app

# Copier les fichiers de dépendances
COPY package*.json ./

# Installer les dépendances
RUN npm ci

# Copier tout le code source du frontend
COPY . .

# Construire l'application pour la production
# La variable VITE_API_URL sera passée au moment du build par docker-compose
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL
RUN npm run build

# --- Étape 2: Servir les fichiers avec Nginx ---
FROM nginx:stable-alpine

# Copier les fichiers statiques construits depuis l'étape de build
COPY --from=build /app/dist /usr/share/nginx/html

# Copier une configuration Nginx personnalisée si nécessaire (optionnel)
# COPY nginx.conf /etc/nginx/conf.d/default.conf

# Exposer le port 80
EXPOSE 80

# La commande par défaut de Nginx se chargera de démarrer le serveur
CMD ["nginx", "-g", "daemon off;"]
