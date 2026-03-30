/**
 * Products listing — filters, sort, grid from API.
 */
function getQueryParam(name) {
  var params = new URLSearchParams(window.location.search);
  return params.get(name);
}

function loadProducts() {
  var category = $('#filter-category').val() || '';
  var priceMin = $('#filter-price-min').val();
  var priceMax = $('#filter-price-max').val();
  var sort = $('#sort-select').val() || '';

  var query = {};
  if (category) query.category = category;
  if (priceMin !== '') query.priceMin = priceMin;
  if (priceMax !== '') query.priceMax = priceMax;
  if (sort) query.sort = sort;

  $('#products-grid')
    .html(
      '<div class="col-12 text-center py-5"><div class="spinner-border text-primary"></div></div>'
    );

  apiGetProducts(query)
    .then(function (products) {
      var $grid = $('#products-grid');
      $grid.empty();
      if (!products.length) {
        $grid.html(
          '<div class="col-12 text-center py-5"><p class="text-muted mb-0">No products match your filters.</p></div>'
        );
        return;
      }
      products.forEach(function (p) {
        var catName = p.category && p.category.name ? p.category.name : '';
        var card =
          '<div class="col-md-6 col-lg-4 mb-4">' +
          '<div class="card shadow-card product-card h-100">' +
          '<a href="product-view.html?id=' +
          encodeURIComponent(p._id) +
          '">' +
          '<img src="' +
          p.image +
          '" class="card-img-top" alt="' +
          $('<div>').text(p.name).html() +
          '" />' +
          '</a>' +
          '<div class="card-body d-flex flex-column">' +
          '<small class="text-muted">' +
          $('<div>').text(catName).html() +
          '</small>' +
          '<h5 class="card-title"><a class="text-dark" href="product-view.html?id=' +
          encodeURIComponent(p._id) +
          '">' +
          $('<div>').text(p.name).html() +
          '</a></h5>' +
          '<div class="stars-sm mb-2">' +
          renderStars(p.rating) +
          '</div>' +
          '<p class="text-muted small flex-grow-1">' +
          $('<div>').text((p.description || '').slice(0, 100)) +
          (p.description && p.description.length > 100 ? '…' : '') +
          '</p>' +
          '<p class="price-tag mt-auto mb-0">' +
          formatPrice(p.price) +
          '</p>' +
          '</div></div></div>';
        $grid.append(card);
      });
    })
    .catch(function () {
      $('#products-grid').html(
        '<div class="col-12"><p class="text-danger">Could not load products.</p></div>'
      );
    });
}

$(document).ready(function () {
  apiGetCategories()
    .then(function (cats) {
      var $sel = $('#filter-category');
      cats.forEach(function (c) {
        $sel.append(
          '<option value="' +
            c._id +
            '">' +
            $('<div>').text(c.name).html() +
            '</option>'
        );
      });
      var pre = getQueryParam('category');
      if (pre) {
        $sel.val(pre);
      }
      loadProducts();
    })
    .catch(function () {
      loadProducts();
    });

  $('#filter-category, #filter-price-min, #filter-price-max, #sort-select').on('change input', function () {
    loadProducts();
  });

  $('#btn-clear-filters').on('click', function () {
    $('#filter-category').val('');
    $('#filter-price-min').val('');
    $('#filter-price-max').val('');
    $('#sort-select').val('');
    loadProducts();
  });
});
