# Étape 1 : Build de l'application
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
# Si vous avez une étape de build (ex: React/Next), décommentez la ligne suivante :
# RUN npm run build 

# Étape 2 : Image finale de production (légère)
FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app /app
EXPOSE 3000
CMD ["npm", "start"]