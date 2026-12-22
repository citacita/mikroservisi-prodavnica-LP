const express = require('express');
const { products, findProductById } = require('./products');

const app = express();

//definise port na kojem će servis slušati zahteve
const PORT = process.env.PORT || 3001;


// lista svih proizvoda
app.get('/products', (req, res) => {
  res.json(products);
});

// jedan proizvod po id-ju
app.get('/products/:id', (req, res) => {
  const product = findProductById(Number(req.params.id));
  if (!product) return res.status(404).json({ error: 'Nije pronađen' });
  res.json(product);
});

// provera da li servis radi
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Product servis radi na portu ${PORT}`);
});