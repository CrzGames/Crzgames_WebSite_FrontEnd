# Set version LTS Node.js
FROM node:25.8.0

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . ./