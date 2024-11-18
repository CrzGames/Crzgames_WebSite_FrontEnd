# Set version LTS
FROM node:23.2.0

# Copie du fichier .npmrc dans le conteneur
#COPY .npmrc /root/.npmrc

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . ./