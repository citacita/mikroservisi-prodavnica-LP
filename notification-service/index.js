const express = require('express');
const amqp = require('amqplib');
const { formatNotification } = require('./notification');

const app = express();
app.disable('x-powered-by');
const notifications = [];

app.get('/notifications', (req, res) => res.json(notifications));
app.get('/health', (req, res) => res.json({ status: 'ok' }));

async function start() {
  const connection = await amqp.connect(process.env.RABBIT_URL);
  connection.on('close', () => process.exit(1)); // Docker ga ponovo pokreće
  const channel = await connection.createChannel();
  await channel.assertQueue('orders', { durable: true });
  await channel.consume('orders', (message) => {
    const text = formatNotification(JSON.parse(message.content.toString()));
    console.log(text);
    notifications.push(text);
    channel.ack(message); // potvrda da je poruka obrađena
  });
  app.listen(3003, () => console.log('Notification servis radi na portu 3003'));
}

start().catch((err) => {
  console.error('Servis nije pokrenut:', err.message);
  process.exit(1);
});