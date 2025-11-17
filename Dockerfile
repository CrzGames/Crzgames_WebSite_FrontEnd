# Set version LTS
FROM node:25.2.1

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . ./