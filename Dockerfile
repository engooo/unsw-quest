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
EXPOSE 8081

CMD ["npm", "start", "--tunnel"]
