/**
 * ShopEase — shared UI helpers (stars, cart badge, format).
 */

function formatPrice(n) {
  return '$' + Number(n).toFixed(2);
}

function renderStars(rating) {
  var r = Math.round(Number(rating) * 2) / 2;
  var full = Math.floor(r);
  var half = r - full >= 0.5;
  var html = '';
  var i;
  for (i = 0; i < full; i++) {
    html += '<i class="fas fa-star"></i>';
  }
  if (half && full < 5) {
    html += '<i class="fas fa-star-half-alt"></i>';
    full++;
  }
  for (i = full + (half ? 1 : 0); i < 5; i++) {
    html += '<i class="far fa-star"></i>';
  }
  return html;
}

function updateCartBadge() {
  apiGetCart()
    .then(function (cart) {
      var count = 0;
      if (cart.items && cart.items.length) {
        cart.items.forEach(function (line) {
          count += line.quantity;
        });
      }
      var el = document.getElementById('cart-count');
      if (el) el.textContent = count;
    })
    .catch(function () {
      var el = document.getElementById('cart-count');
      if (el) el.textContent = '0';
    });
}

$(document).ready(function () {
  updateCartBadge();
});
