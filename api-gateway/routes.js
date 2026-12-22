const routes = [
  { path: '/users', target: process.env.USER_URL || 'http://localhost:3004' },
  { path: '/products', target: process.env.PRODUCT_URL || 'http://localhost:3001' },
  { path: '/orders', target: process.env.ORDER_URL || 'http://localhost:3002' },
  { path: '/notifications', target: process.env.NOTIFICATION_URL || 'http://localhost:3003' },
];
module.exports = { routes };