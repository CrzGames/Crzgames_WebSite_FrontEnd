# Set version LTS
FROM node:24.0.2

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . ./