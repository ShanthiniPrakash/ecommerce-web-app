/**
 * Cart page — quantity, remove, totals from API.
 */
function renderCart(cart) {
  var $tbody = $('#cart-tbody');
  $tbody.empty();
  var subtotal = 0;

  if (!cart.items || !cart.items.length) {
    $tbody.html(
      '<tr><td colspan="5" class="text-center text-muted py-5">Your cart is empty. <a href="products.html">Continue shopping</a></td></tr>'
    );
    $('#cart-subtotal').text(formatPrice(0));
    $('#cart-total').text(formatPrice(0));
    $('#btn-checkout').prop('disabled', true);
    return;
  }

  $('#btn-checkout').prop('disabled', false);

  cart.items.forEach(function (line) {
    var p = line.productId;
    if (!p) return;
    var qty = line.quantity;
    var lineTotal = p.price * qty;
    subtotal += lineTotal;
    var pid = p._id;

    var row =
      '<tr data-product-id="' +
      pid +
      '">' +
      '<td><img src="' +
      p.image +
      '" alt="" class="rounded" style="width:72px;height:72px;object-fit:cover;" /></td>' +
      '<td><a href="product-view.html?id=' +
      encodeURIComponent(pid) +
      '">' +
      $('<div>').text(p.name).html() +
      '</a></td>' +
      '<td class="align-middle">' +
      formatPrice(p.price) +
      '</td>' +
      '<td class="align-middle">' +
      '<div class="btn-group">' +
      '<button type="button" class="btn btn-outline-secondary btn-sm btn-cart-minus" data-id="' +
      pid +
      '"><i class="fas fa-minus"></i></button>' +
      '<span class="btn btn-light btn-sm disabled px-3 cart-qty-display">' +
      qty +
      '</span>' +
      '<button type="button" class="btn btn-outline-secondary btn-sm btn-cart-plus" data-id="' +
      pid +
      '"><i class="fas fa-plus"></i></button>' +
      '</div></td>' +
      '<td class="align-middle text-right">' +
      '<span class="font-weight-bold">' +
      formatPrice(lineTotal) +
      '</span><br/>' +
      '<button type="button" class="btn btn-link btn-sm text-danger p-0 btn-cart-remove" data-id="' +
      pid +
      '"><i class="fas fa-trash-alt mr-1"></i>Remove</button>' +
      '</td></tr>';
    $tbody.append(row);
  });

  $('#cart-subtotal').text(formatPrice(subtotal));
  $('#cart-total').text(formatPrice(subtotal));
}

function reloadCart() {
  apiGetCart()
    .then(renderCart)
    .catch(function () {
      $('#cart-tbody').html('<tr><td colspan="5" class="text-danger">Could not load cart.</td></tr>');
    });
}

$(document).ready(function () {
  reloadCart();

  $('#cart-tbody').on('click', '.btn-cart-plus', function () {
    var id = $(this).data('id');
    var $row = $('tr[data-product-id="' + id + '"]');
    var q = parseInt($row.find('.cart-qty-display').text(), 10) || 1;
    apiUpdateCartItem(id, q + 1)
      .then(function (cart) {
        renderCart(cart);
        updateCartBadge();
      })
      .catch(function () {
        alert('Update failed.');
      });
  });

  $('#cart-tbody').on('click', '.btn-cart-minus', function () {
    var id = $(this).data('id');
    var $row = $('tr[data-product-id="' + id + '"]');
    var q = parseInt($row.find('.cart-qty-display').text(), 10) || 1;
    if (q <= 1) return;
    apiUpdateCartItem(id, q - 1)
      .then(function (cart) {
        renderCart(cart);
        updateCartBadge();
      })
      .catch(function () {
        alert('Update failed.');
      });
  });

  $('#cart-tbody').on('click', '.btn-cart-remove', function () {
    var id = $(this).data('id');
    apiDeleteCartItem(id)
      .then(function (cart) {
        renderCart(cart);
        updateCartBadge();
      })
      .catch(function () {
        alert('Could not remove item.');
      });
  });
});
