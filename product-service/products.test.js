const { findProductById } = require('./products');

test('pronalazi proizvod po id-ju', () => {
  expect(findProductById(1).name).toBe('Laptop');
});

test('vraća undefined ako proizvod ne postoji', () => {
  expect(findProductById(99)).toBeUndefined();
});