const logger = require('pino')();
const express = require('express');
const { createOrder } = require('./orders');
const { publishOrder } = require('./queue');
const { reactiveFetch } = require('./reactive');

const app = express();
app.disable('x-powered-by');
app.use(express.json());

const PRODUCT_URL = process.env.PRODUCT_URL || 'http://localhost:3001';
const orders = [];

app.post('/orders', async (req, res) => {
  const { productId, quantity } = req.body || {};
  try {
    const result = await createOrder(reactiveFetch, PRODUCT_URL, productId, quantity);
    if (result.status === 201) {
      orders.push(result.body);
      logger.info('Napravljena porudžbina');
      publishOrder(result.body).catch((err) => logger.error(`Poruka nije poslata: ${err.message}`));
    }
    res.status(result.status).json(result.body);
  } catch {
    logger.error('Product servis nije dostupan');
    res.status(503).json({ error: 'Product servis nije dostupan' });
  }
});

app.get('/orders', (req, res) => res.json(orders));
app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.listen(3002, () => logger.info('Order servis radi na portu 3002'));