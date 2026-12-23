const test = require('node:test');
const assert = require('node:assert');

const URL = 'http://localhost:3000'; // API Gateway
const getJson = async (path) => (await fetch(URL + path)).json();

test('porudžbina stiže do obaveštenja', async () => {
  const before = (await getJson('/notifications')).length;

  const response = await fetch(`${URL}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productId: 2, quantity: 7 }),
  });
  assert.strictEqual(response.status, 201);
  assert.strictEqual((await response.json()).total, 140);

  // poruka putuje kroz RabbitMQ, pa čekamo do 5 sekundi
  let notifications = [];
  for (let i = 0; i < 10 && notifications.length <= before; i++) {
    await new Promise((resolve) => setTimeout(resolve, 500));
    notifications = await getJson('/notifications');
  }
  assert.ok(notifications.length > before);
  assert.match(notifications.at(-1), /ukupno 140/);
});