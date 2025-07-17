# Set version LTS
FROM node:24.4.1

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . ./