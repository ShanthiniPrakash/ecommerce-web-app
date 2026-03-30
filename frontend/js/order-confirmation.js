/**
 * Order confirmation — display last order from sessionStorage.
 */
$(document).ready(function () {
  var raw = sessionStorage.getItem('lastOrder');
  if (!raw) {
    $('#oc-content').html(
      '<p class="text-muted">No order information found. <a href="index.html">Return home</a></p>'
    );
    return;
  }
  try {
    var order = JSON.parse(raw);
    $('#oc-order-num').text(order.orderNumber);
    $('#oc-email').text(order.email);
    $('#oc-status').text(order.status);
  } catch (e) {
    $('#oc-content').html('<p class="text-danger">Could not read order.</p>');
  }

  $('#oc-home').on('click', function () {
    sessionStorage.removeItem('lastOrder');
  });
});
