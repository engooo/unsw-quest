# Base image for development
FROM node:20-alpine AS development

WORKDIR /app

RUN apk add --no-cache git

COPY package.json package-lock.json ./

RUN npm ci

COPY . .

EXPOSE 8081

CMD ["npm", "start", "--tunnel"]
