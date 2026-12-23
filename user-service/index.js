const logger = require('pino')();
const express = require('express');
const { users, findUserById } = require('./users');

const app = express();
app.disable('x-powered-by');

app.get('/users', (req, res) => res.json(users));
app.get('/users/:id', (req, res) => {
  const user = findUserById(Number(req.params.id));
  if (!user) return res.status(404).json({ error: 'Nije pronađen' });
  res.json(user);
});
app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.listen(3004, () => logger.info('User servis radi na portu 3004'));