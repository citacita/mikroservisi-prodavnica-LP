const logger = require('pino')();
const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const { routes } = require('./routes');

const app = express();
app.disable('x-powered-by');

app.get('/health', (req, res) => res.json({ status: 'ok' }));

for (const { path, target } of routes) {
  app.use(createProxyMiddleware({ target, changeOrigin: true, pathFilter: path }));
}

app.listen(3000, () => logger.info('API Gateway radi na portu 3000'));