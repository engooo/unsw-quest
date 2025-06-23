# Base image for development
FROM node:20-alpine AS development

WORKDIR /app

RUN apk add --no-cache git

COPY package.json package-lock.json ./

RUN npm ci

COPY . .

EXPOSE 19000
EXPOSE 19001
EXPOSE 19002

CMD ["npm", "start"]

FROM node:20-alpine AS production-build

WORKDIR /app

COPY package.json package-lock.json ./

RUN npm ci --production

COPY . .

RUN npm install -g expo-cli

RUN npx expo export:web

FROM nginx:alpine AS production

COPY --from=production-build /app/web-build /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
