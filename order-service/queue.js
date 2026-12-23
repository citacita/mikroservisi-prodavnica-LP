const logger = require('pino')();
const amqp = require('amqplib');
let channelPromise;

async function connect() {
  const connection = await amqp.connect(process.env.RABBIT_URL);
  connection.on('error', (err) => logger.error(err.message));
  connection.on('close', () => { channelPromise = undefined; });
  const channel = await connection.createChannel();
  await channel.assertQueue('orders', { durable: true });
  return channel;
}

async function publishOrder(order) {
  channelPromise ??= connect().catch((err) => { channelPromise = undefined; throw err; });
  const channel = await channelPromise;
  channel.sendToQueue('orders', Buffer.from(JSON.stringify(order)), { persistent: true });
}

module.exports = { publishOrder };
