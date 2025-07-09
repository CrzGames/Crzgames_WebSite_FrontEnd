# Set version LTS
FROM node:24.4.0

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . ./