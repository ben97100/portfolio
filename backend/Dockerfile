# Utiliser une image Node.js officielle.
# 'alpine' est une version légère, idéale pour la production.
FROM node:18-alpine

# Définir le répertoire de travail dans le conteneur
WORKDIR /usr/src/app

# Copier les fichiers de dépendances
# On les copie avant le reste du code pour profiter du cache de Docker
# et ne réinstaller les dépendances que si elles changent.
COPY package*.json ./

# Installer les dépendances de production
RUN npm ci --only=production

# Copier le reste du code de l'application
COPY . .

# Le script de migration n'est pas nécessaire en production,
# mais si vous aviez des migrations à lancer au démarrage,
# vous pourriez les exécuter ici.

# Exposer le port sur lequel l'application tourne
EXPOSE 5000

# Définir la variable d'environnement pour Node
ENV NODE_ENV=production

# La commande pour démarrer l'application
CMD [ "node", "server.js" ]
