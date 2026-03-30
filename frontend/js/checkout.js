/**
 * Checkout — billing form, order summary from cart, POST /order.
 */
function renderSummary(cart) {
  var $list = $('#checkout-items');
  $list.empty();
  var subtotal = 0;

  if (!cart.items || !cart.items.length) {
    $list.html('<li class="list-group-item text-muted">Your cart is empty.</li>');
    $('#co-total').text(formatPrice(0));
    $('#btn-purchase').prop('disabled', true);
    return;
  }

  $('#btn-purchase').prop('disabled', false);

  cart.items.forEach(function (line) {
    var p = line.productId;
    if (!p) return;
    var lineTotal = p.price * line.quantity;
    subtotal += lineTotal;
    $list.append(
      '<li class="list-group-item d-flex justify-content-between align-items-center">' +
        '<span><img src="' +
        p.image +
        '" class="rounded mr-2" style="width:40px;height:40px;object-fit:cover;vertical-align:middle;" alt="" />' +
        $('<div>').text(p.name).html() +
        ' × ' +
        line.quantity +
        '</span>' +
        '<span>' +
        formatPrice(lineTotal) +
        '</span>' +
        '</li>'
    );
  });

  $('#co-total').text(formatPrice(subtotal));
}

$(document).ready(function () {
  apiGetCart()
    .then(renderSummary)
    .catch(function () {
      $('#checkout-items').html('<li class="list-group-item text-danger">Could not load cart.</li>');
    });

  $('#checkout-form').on('submit', function (e) {
    e.preventDefault();
    var payload = {
      firstName: $('#co-first').val().trim(),
      lastName: $('#co-last').val().trim(),
      phone: $('#co-phone').val().trim(),
      email: $('#co-email').val().trim(),
      address: $('#co-address').val().trim(),
      address2: $('#co-address2').val().trim(),
      country: $('#co-country').val(),
      zip: $('#co-zip').val().trim(),
      city: $('#co-city').val().trim(),
      notes: $('#co-notes').val().trim()
    };

    if (!payload.firstName || !payload.lastName || !payload.email) {
      alert('Please fill in required fields.');
      return;
    }

    $('#btn-purchase').prop('disabled', true);

    apiCreateOrder(payload)
      .then(function (order) {
        sessionStorage.setItem('lastOrder', JSON.stringify(order));
        window.location.href = 'order_confirmation.html';
      })
      .catch(function (err) {
        alert(err.message || 'Order could not be placed.');
        $('#btn-purchase').prop('disabled', false);
      });
  });
});
