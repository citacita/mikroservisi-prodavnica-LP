async function getProducts(db) {
  const result = await db.query('SELECT id, name, price FROM products ORDER BY id');
  return result.rows;
}

async function findProductById(db, id) {
  if (!Number.isInteger(id)) return undefined;
  const result = await db.query('SELECT id, name, price FROM products WHERE id = $1', [id]);
  return result.rows[0];
}

module.exports = { getProducts, findProductById };