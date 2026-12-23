# 1. faza: instalacija biblioteka
FROM node:26-alpine AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev --ignore-scripts

# 2. faza: konačan, manji image
FROM node:26-alpine
WORKDIR /app
ENV PORT=3001
COPY --from=deps /app/node_modules ./node_modules
COPY package.json index.js products.js ./
EXPOSE 3001
USER node
CMD ["node", "index.js"]