const { findProductById } = require('./products');

test('vraća proizvod iz baze', async () => {
  const db = { query: async () => ({ rows: [{ id: 1, name: 'Laptop' }] }) };
  expect((await findProductById(db, 1)).name).toBe('Laptop');
});

test('vraća undefined ako proizvod ne postoji', async () => {
  const db = { query: async () => ({ rows: [] }) };
  expect(await findProductById(db, 99)).toBeUndefined();
});