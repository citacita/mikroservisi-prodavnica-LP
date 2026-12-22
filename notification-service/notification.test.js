const { formatNotification } = require('./notification');

test('pravi tekst obaveštenja', () => {
  const text = formatNotification({ productId: 1, quantity: 2, total: 1600 });
  expect(text).toContain('ukupno 1600');
});