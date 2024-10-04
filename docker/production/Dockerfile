# Set version LTS
FROM node:20.17.0 as build-stage

# Copie du fichier .npmrc dans le container pour les package npm private
#COPY .npmrc /root/.npmrc

WORKDIR /app

COPY package*.json .

RUN npm ci

COPY . .

RUN npm run build:prod

FROM nginx:stable-alpine as production-stage

COPY --from=build-stage /app/dist /usr/share/nginx/html

# Stripe for Apple Pay
COPY docker/production/apple-developer-merchantid-domain-association /usr/share/nginx/html/.well-known/apple-developer-merchantid-domain-association

# Copiez le fichier de configuration Nginx personnalisé
COPY ./docker/nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]