function formatNotification(order) {
  return `Nova porudžbina: proizvod ${order.productId}, količina ${order.quantity}, ukupno ${order.total}`;
}

module.exports = { formatNotification };