/**
 * Product detail — gallery, add to cart, related products.
 */
function getId() {
  var params = new URLSearchParams(window.location.search);
  return params.get('id');
}

function loadProduct() {
  var id = getId();
  if (!id) {
    $('#product-root').html(
      '<div class="col-12"><p class="text-danger">No product selected.</p><a href="products.html">Back to products</a></div>'
    );
    return;
  }

  apiGetProduct(id)
    .then(function (p) {
      document.title = 'ShopEase — ' + p.name;

      var images = [p.image];
      // Use additional stable images for carousel variety
      images.push('https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80');
      images.push('https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80');

      var indicators = '';
      var inner = '';
      images.forEach(function (src, i) {
        indicators +=
          '<li data-target="#productCarousel" data-slide-to="' +
          i +
          '"' +
          (i === 0 ? ' class="active"' : '') +
          '></li>';
        inner +=
          '<div class="carousel-item' +
          (i === 0 ? ' active' : '') +
          '">' +
          '<img src="' +
          src +
          '" class="d-block w-100 rounded" style="max-height:420px;object-fit:cover;" alt="" />' +
          '</div>';
      });
      $('#pv-carousel-indicators').html(indicators);
      $('#pv-carousel-inner').html(inner);
      $('#productCarousel').carousel({ interval: 5000 });

      $('#pv-title').text(p.name);
      $('#pv-price').text(formatPrice(p.price));
      $('#pv-stars').html(renderStars(p.rating));
      $('#pv-desc').text(p.description || '');
      $('#pv-category').text(p.category && p.category.name ? p.category.name : '');
      $('#pv-add-cart').data('product-id', p._id);

      var catId = p.category && p.category._id ? p.category._id : p.category;
      return apiGetProducts({ category: catId }).then(function (list) {
        var related = list.filter(function (x) {
          return String(x._id) !== String(p._id);
        }).slice(0, 4);
        var $row = $('#pv-related');
        $row.empty();
        if (!related.length) {
          $row.html('<div class="col-12"><p class="text-muted small">No related products.</p></div>');
          return;
        }
        related.forEach(function (r) {
          var card =
            '<div class="col-md-6 col-lg-3 mb-4">' +
            '<div class="card shadow-card product-card h-100">' +
            '<a href="product-view.html?id=' +
            encodeURIComponent(r._id) +
            '">' +
            '<img src="' +
            r.image +
            '" class="card-img-top" alt="" />' +
            '</a>' +
            '<div class="card-body">' +
            '<h6 class="card-title"><a class="text-dark" href="product-view.html?id=' +
            encodeURIComponent(r._id) +
            '">' +
            $('<div>').text(r.name).html() +
            '</a></h6>' +
            '<div class="stars-sm">' +
            renderStars(r.rating) +
            '</div>' +
            '<p class="price-tag mb-0">' +
            formatPrice(r.price) +
            '</p>' +
            '</div></div></div>';
          $row.append(card);
        });
      });
    })
    .catch(function () {
      $('#product-root').html(
        '<div class="col-12"><p class="text-danger">Product not found.</p><a href="products.html">Back to products</a></div>'
      );
    });
}

$(document).ready(function () {
  $('#pv-toast').toast({ autohide: true, delay: 3000 });
  loadProduct();

  $('#pv-qty-minus').on('click', function () {
    var $inp = $('#pv-qty');
    var v = parseInt($inp.val(), 10) || 1;
    if (v > 1) $inp.val(v - 1);
  });
  $('#pv-qty-plus').on('click', function () {
    var $inp = $('#pv-qty');
    var v = parseInt($inp.val(), 10) || 1;
    $inp.val(v + 1);
  });

  $('#pv-add-cart').on('click', function () {
    var pid = $(this).data('product-id');
    if (!pid) return;
    var qty = parseInt($('#pv-qty').val(), 10) || 1;
    apiAddToCart(pid, qty)
      .then(function () {
        updateCartBadge();
        $('#pv-toast').toast('show');
      })
      .catch(function () {
        alert('Could not add to cart.');
      });
  });
});
