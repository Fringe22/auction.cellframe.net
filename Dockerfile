FROM node:16-alpine as builder

WORKDIR /app
COPY . .
RUN npm install -g npm@8.19.4
RUN rm -fr /root/.npm/_cacache
RUN npm cache clear --force
RUN npm install
RUN npm run build --

FROM nginx:alpine3.18 as production-stage

WORKDIR /app
COPY --from=builder /app/dist /app
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
