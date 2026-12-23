const { reactiveFetch } = require('./reactive');
const { publishOrder } = require('./queue');
const express = require('express');
const { createOrder } = require('./orders');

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
      publishOrder(result.body).catch((err) => console.error('Poruka nije poslata:', err.message));
    }
    res.status(result.status).json(result.body);
  } catch{
    res.status(503).json({ error: 'Product servis nije dostupan' });
  }
});

app.get('/orders', (req, res) => res.json(orders));
app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.listen(3002, () => console.log('Order servis radi na portu 3002'));