const { routes } = require('./routes');

test('gateway ima sve četiri rute', () => {
  expect(routes.map((r) => r.path)).toEqual(['/users', '/products', '/orders', '/notifications']);
});