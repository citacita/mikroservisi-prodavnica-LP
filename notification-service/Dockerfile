FROM node:26-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev

FROM node:26-alpine
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY package.json index.js notification.js ./
EXPOSE 3003
USER node
CMD ["node", "index.js"]