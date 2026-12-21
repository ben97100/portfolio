# Image Node.js 22 (LTS) légère. Mongoose 9 et le pilote MongoDB 7 exigent Node 20 ou plus.
FROM node:22-alpine

WORKDIR /usr/src/app
ENV NODE_ENV=production

# Dépendances d'abord, pour profiter du cache de Docker.
COPY package*.json ./
RUN npm ci --omit=dev && npm cache clean --force

# Code de l'application, possédé par l'utilisateur non privilégié « node » fourni par l'image.
COPY --chown=node:node . .

# Le serveur ne tourne jamais en root : une faille dans l'API ne donnerait pas la main sur le conteneur.
USER node

EXPOSE 5000
HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1:5000/api/health || exit 1

CMD ["node", "server.js"]
