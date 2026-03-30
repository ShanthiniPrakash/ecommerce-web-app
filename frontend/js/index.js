/**
 * Home page — carousel static slides; categories and latest products from API.
 */
$(document).ready(function () {
  apiGetCategories()
    .then(function (cats) {
      var $row = $('#home-categories');
      $row.empty();
      cats.forEach(function (c) {
        var card =
          '<div class="col-md-6 col-lg-3 mb-4">' +
          '<div class="card shadow-card card-category h-100">' +
          '<a href="products.html?category=' +
          encodeURIComponent(c._id) +
          '" class="text-dark">' +
          '<img src="' +
          c.image +
          '" class="card-img-top" alt="' +
          $('<div>').text(c.name).html() +
          '" />' +
          '<div class="card-body text-center">' +
          '<h5 class="card-title mb-0">' +
          $('<div>').text(c.name).html() +
          '</h5>' +
          '</div></a></div></div>';
        $row.append(card);
      });
    })
    .catch(function () {
      $('#home-categories').html(
        '<div class="col-12"><p class="text-muted">Categories could not be loaded.</p></div>'
      );
    });

  apiGetProducts()
    .then(function (products) {
      var slice = products.slice(0, 6);
      var $grid = $('#home-latest');
      $grid.empty();
      slice.forEach(function (p) {
        var card = buildProductCard(p);
        $grid.append('<div class="col-md-6 col-lg-4 mb-4">' + card + '</div>');
      });
    })
    .catch(function () {
      $('#home-latest').html(
        '<div class="col-12"><p class="text-muted">Products could not be loaded.</p></div>'
      );
    });
});

function buildProductCard(p) {
  var catName = p.category && p.category.name ? p.category.name : '';
  return (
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
    '<p class="price-tag mt-auto mb-0">' +
    formatPrice(p.price) +
    '</p>' +
    '</div></div>'
  );
}
