FROM gitlab.demlabs.net:5050/sources/registry/node:22.14.0-alpine

ENV APP_ROOT /app

WORKDIR ${APP_ROOT}
ADD . ${APP_ROOT}

RUN npm ci
RUN npm run build

EXPOSE 3000

CMD ["npm", "run", "start"]
