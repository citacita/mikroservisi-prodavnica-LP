const products = [
  { id: 1, name: 'Laptop', price: 800 },
  { id: 2, name: 'Miš', price: 20 },
];

function findProductById(id) {
  return products.find((p) => p.id === id);
}

module.exports = { products, findProductById };
