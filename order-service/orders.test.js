const { createOrder } = require('./orders');

test('računa ukupnu cenu', async () => {
  const fakeFetch = async () => ({ ok: true, status: 200, json: async () => ({ price: 20 }) });
  const result = await createOrder(fakeFetch, '', 2, 3);
  expect(result.body.total).toBe(60);
});

test('odbija količinu 0', async () => {
  const result = await createOrder(null, '', 1, 0);
  expect(result.status).toBe(400);
});