const express = require('express');
const app = express();

const products = [
  { id: 1, name: 'Laptop', price: 800 },
  { id: 2, name: 'Miš', price: 20 },
];

// vraća listu proizvoda
app.get('/products', (req, res) => {
  res.json(products);
});

// provera da li servis radi
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(3001, () => {
  console.log('Product servis radi na portu 3001');
});