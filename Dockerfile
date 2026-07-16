FROM node:14.7.0-alpine as PROD
WORKDIR /usr/share/nodejs
COPY . .
RUN yarn install
RUN yarn build
EXPOSE 3000
CMD ["node", "./dist/index.js"]


FROM node:14.7.0-alpine as DEV
WORKDIR /usr/share/nodejs
COPY . .
RUN yarn install
RUN yarn build
EXPOSE 3000
CMD ["node", "./dist/index.js"]