/**
 * Search page — filter products by query and render table.
 */
var allProducts = [];

function runSearch() {
  var q = ($('#search-input').val() || '').toLowerCase().trim();
  var $tb = $('#search-tbody');
  $tb.empty();

  var filtered = allProducts;
  if (q) {
    filtered = allProducts.filter(function (p) {
      var name = (p.name || '').toLowerCase();
      var desc = (p.description || '').toLowerCase();
      return name.indexOf(q) >= 0 || desc.indexOf(q) >= 0;
    });
  }

  if (!filtered.length) {
    $tb.append(
      '<tr><td colspan="5" class="text-center text-muted py-4">No products found.</td></tr>'
    );
    return;
  }

  filtered.forEach(function (p) {
    $tb.append(
      '<tr>' +
        '<td><img src="' +
        p.image +
        '" alt="" /></td>' +
        '<td><a href="product-view.html?id=' +
        encodeURIComponent(p._id) +
        '">' +
        $('<div>').text(p.name).html() +
        '</a></td>' +
        '<td class="d-none d-md-table-cell">' +
        $('<div>').text((p.description || '').slice(0, 120)) +
        ((p.description || '').length > 120 ? '…' : '') +
        '</td>' +
        '<td><span class="stars-sm">' +
        renderStars(p.rating) +
        '</span></td>' +
        '<td class="font-weight-bold text-primary">' +
        formatPrice(p.price) +
        '</td>' +
        '</tr>'
    );
  });
}

$(document).ready(function () {
  apiGetProducts()
    .then(function (products) {
      allProducts = products;
      runSearch();
    })
    .catch(function () {
      $('#search-tbody').html(
        '<tr><td colspan="5" class="text-danger">Could not load products.</td></tr>'
      );
    });

  $('#search-input').on('input', function () {
    runSearch();
  });

  $('#search-form').on('submit', function (e) {
    e.preventDefault();
    runSearch();
  });
});
