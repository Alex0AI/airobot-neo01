FROM node:22-alpine
WORKDIR /app
COPY server ./server
COPY docs/platform/store.js ./docs/platform/store.js
COPY docs/platform/data.js ./docs/platform/data.js
COPY package.json ./package.json
ENV NODE_ENV=production HOST=0.0.0.0 PORT=4175 DATABASE_PATH=/data/airobot.sqlite
RUN mkdir /data && chown node:node /data
USER node
VOLUME ["/data"]
EXPOSE 4175
CMD ["node","server/start.mjs"]
