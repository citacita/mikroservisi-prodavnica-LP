const logger = require('pino')();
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
  connection.on('close', () => process.exit(1));
  const channel = await connection.createChannel();
  await channel.assertQueue('orders', { durable: true });
  await channel.consume('orders', (message) => {
    const text = formatNotification(JSON.parse(message.content.toString()));
    logger.info(text);
    notifications.push(text);
    channel.ack(message);
  });
  app.listen(3003, () => logger.info('Notification servis radi na portu 3003'));
}

start().catch((err) => {
  logger.error(`Servis nije pokrenut: ${err.message}`);
  process.exit(1);
});