/**
 * Categories page — cards linking to filtered product list.
 */
$(document).ready(function () {
  apiGetCategories()
    .then(function (cats) {
      var $row = $('#category-grid');
      $row.empty();
      cats.forEach(function (c) {
        var card =
          '<div class="col-md-6 col-lg-3 mb-4">' +
          '<div class="card shadow-card card-category h-100">' +
          '<a href="products.html?category=' +
          encodeURIComponent(c._id) +
          '" class="text-dark d-block">' +
          '<img src="' +
          c.image +
          '" class="card-img-top" alt="' +
          $('<div>').text(c.name).html() +
          '" />' +
          '<div class="card-body text-center">' +
          '<h5 class="card-title mb-2">' +
          $('<div>').text(c.name).html() +
          '</h5>' +
          '<span class="btn btn-sm btn-primary"><i class="fas fa-arrow-right mr-1"></i>Browse products</span>' +
          '</div></a></div></div>';
        $row.append(card);
      });
    })
    .catch(function () {
      $('#category-grid').html(
        '<div class="col-12"><p class="text-danger">Could not load categories.</p></div>'
      );
    });
});
