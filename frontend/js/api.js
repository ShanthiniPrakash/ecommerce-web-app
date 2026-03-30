/**
 * ShopEase — API helpers (fetch, same origin as Express static server).
 */

function apiGetProducts(query) {
  const q = query ? '?' + new URLSearchParams(query).toString() : '';
  return fetch('/products' + q).then(function (res) {
    if (!res.ok) throw new Error('Failed to load products');
    return res.json();
  });
}

function apiGetProduct(id) {
  return fetch('/products/' + encodeURIComponent(id)).then(function (res) {
    if (!res.ok) throw new Error('Product not found');
    return res.json();
  });
}

function apiGetCategories() {
  return fetch('/categories').then(function (res) {
    if (!res.ok) throw new Error('Failed to load categories');
    return res.json();
  });
}

function apiGetCart() {
  return fetch('/cart').then(function (res) {
    if (!res.ok) throw new Error('Failed to load cart');
    return res.json();
  });
}

function apiAddToCart(productId, quantity) {
  return fetch('/cart', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productId: productId, quantity: quantity || 1 })
  }).then(function (res) {
    if (!res.ok) throw new Error('Could not add to cart');
    return res.json();
  });
}

function apiUpdateCartItem(productId, quantity) {
  return fetch('/cart/' + encodeURIComponent(productId), {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ quantity: quantity })
  }).then(function (res) {
    if (!res.ok) throw new Error('Could not update cart');
    return res.json();
  });
}

function apiDeleteCartItem(productId) {
  return fetch('/cart/' + encodeURIComponent(productId), {
    method: 'DELETE'
  }).then(function (res) {
    if (!res.ok) throw new Error('Could not remove item');
    return res.json();
  });
}

function apiCreateOrder(payload) {
  return fetch('/order', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  }).then(function (res) {
    if (!res.ok) {
      return res.json().then(
        function (err) {
          throw new Error(err.message || 'Order failed');
        },
        function () {
          throw new Error('Order failed');
        }
      );
    }
    return res.json();
  });
}
