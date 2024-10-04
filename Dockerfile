# Set version LTS
FROM node:20.17.0

# Copie du fichier .npmrc dans le conteneur
#COPY .npmrc /root/.npmrc

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . ./