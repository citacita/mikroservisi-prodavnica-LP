FROM node:26-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev --ignore-scripts

FROM node:26-alpine
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY package.json index.js orders.js queue.js reactive.js ./
EXPOSE 3002
USER node
CMD ["node", "index.js"]