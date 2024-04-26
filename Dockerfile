FROM node:21-alpine as builder

ENV PYTHONUNBUFFERED=1
RUN apk add --update --no-cache python3 pip3 && ln -sf python3 /usr/bin/python
RUN python3 -m ensurepip
WORKDIR /app
COPY . .
RUN npm install -g npm@10.4.0
RUN rm -fr /root/.npm/_cacache
RUN npm cache clear --force
RUN npm install
RUN npm run build --

FROM nginx:alpine3.18 as production-stage

WORKDIR /app
COPY --from=builder /app/dist /app
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
