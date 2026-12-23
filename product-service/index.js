const logger = require('pino')();
const express = require('express');
const { Pool } = require('pg');
const { getProducts, findProductById } = require('./products');

const app = express();
app.disable('x-powered-by');
const db = new Pool();
db.on('error', (err) => logger.error(err.message));

app.get('/products', async (req, res) => {
  res.json(await getProducts(db));
});

app.get('/products/:id', async (req, res) => {
  const product = await findProductById(db, Number(req.params.id));
  if (!product) return res.status(404).json({ error: 'Nije pronađen' });
  res.json(product);
});

app.get('/health', async (req, res) => {
  await db.query('SELECT 1');
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => logger.info(`Product servis radi na portu ${PORT}`));