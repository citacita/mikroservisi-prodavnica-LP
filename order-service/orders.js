async function createOrder(fetchFn, baseUrl, productId, quantity) {
  if (!Number.isInteger(productId) || !Number.isInteger(quantity) || quantity < 1) {
    return { status: 400, body: { error: 'Neispravni podaci' } };
  }
  const response = await fetchFn(`${baseUrl}/products/${productId}`);
  if (response.status === 404) return { status: 404, body: { error: 'Proizvod ne postoji' } };
  if (!response.ok) return { status: 503, body: { error: 'Product servis ne radi' } };

  const product = await response.json();
  return { status: 201, body: { productId, quantity, total: product.price * quantity } };
}

module.exports = { createOrder };