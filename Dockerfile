FROM node as base

FROM node as development
WORKDIR /app
COPY package.json .
RUN npm install
COPY . .
CMD ["npm","run","dev"]

FROM node as production
WORKDIR /app
COPY package.json .
RUN npm install --only=production
COPY . .
CMD ["npm","start"]
