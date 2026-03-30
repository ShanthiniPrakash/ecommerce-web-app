/**
 * In-memory data store (pure JavaScript — no database).
 * Same response shapes as the previous Mongoose API for the frontend.
 */

const CATEGORY_DEFS = [
  {
    _id: 'cat-electronics',
    name: 'Electronics',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&q=80'
  },
  {
    _id: 'cat-fashion',
    name: 'Fashion',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&q=80'
  },
  {
    _id: 'cat-home',
    name: 'Home & Living',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80'
  },
  {
    _id: 'cat-sports',
    name: 'Sports',
    image: 'https://images.unsplash.com/photo-1517649763962-0c62306601b7?w=600&q=80'
  }
];

const E = 'cat-electronics';
const F = 'cat-fashion';
const H = 'cat-home';
const S = 'cat-sports';

const PRODUCT_DEFS = [
  {
    _id: 'prod-001',
    name: 'Wireless Headphones Pro',
    price: 129.99,
    categoryId: E,
    description: 'Noise-cancelling over-ear headphones with 30-hour battery life.',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
    rating: 4.5
  },
  {
    _id: 'prod-002',
    name: 'Smart Watch Series X',
    price: 249.0,
    categoryId: E,
    description: 'Fitness tracking, heart rate monitor, and AMOLED display.',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80',
    rating: 4.8
  },
  {
    _id: 'prod-003',
    name: 'Portable Bluetooth Speaker',
    price: 79.5,
    categoryId: E,
    description: 'Waterproof speaker with deep bass and 12h playtime.',
    image: 'https://images.unsplash.com/photo-1608043152269-423db2d4f407?w=600&q=80',
    rating: 4.2
  },
  {
    _id: 'prod-004',
    name: 'Classic Denim Jacket',
    price: 89.99,
    categoryId: F,
    description: 'Comfortable fit denim jacket for all seasons.',
    image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93a0?w=600&q=80',
    rating: 4.6
  },
  {
    _id: 'prod-005',
    name: 'Cotton Summer Dress',
    price: 59.0,
    categoryId: F,
    description: 'Lightweight breathable cotton dress.',
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600&q=80',
    rating: 4.4
  },
  {
    _id: 'prod-006',
    name: 'Leather Sneakers',
    price: 119.0,
    categoryId: F,
    description: 'Premium leather sneakers with cushioned sole.',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&q=80',
    rating: 4.7
  },
  {
    _id: 'prod-007',
    name: 'Ceramic Table Lamp',
    price: 45.99,
    categoryId: H,
    description: 'Minimalist ceramic lamp for bedside or desk.',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80',
    rating: 4.3
  },
  {
    _id: 'prod-008',
    name: 'Velvet Throw Pillow Set',
    price: 34.5,
    categoryId: H,
    description: 'Set of two soft velvet decorative pillows.',
    image: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2fc?w=600&q=80',
    rating: 4.1
  },
  {
    _id: 'prod-009',
    name: 'Yoga Mat Premium',
    price: 42.0,
    categoryId: S,
    description: 'Non-slip extra thick yoga mat with carrying strap.',
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&q=80',
    rating: 4.9
  },
  {
    _id: 'prod-010',
    name: 'Running Shoes Air',
    price: 139.99,
    categoryId: S,
    description: 'Lightweight running shoes with responsive cushioning.',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80',
    rating: 4.8
  },
  {
    _id: 'prod-011',
    name: 'Stainless Water Bottle',
    price: 28.0,
    categoryId: S,
    description: 'Insulated 32oz bottle keeps drinks cold 24 hours.',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80',
    rating: 4.5
  },
  {
    _id: 'prod-012',
    name: '4K Action Camera',
    price: 299.0,
    categoryId: E,
    description: 'Waterproof 4K camera with stabilization.',
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=600&q=80',
    rating: 4.6
  }
];

/** @type {typeof CATEGORY_DEFS} */
let categories = [];

/** @type {Array} */
let products = [];

/** @type {{ key: string, items: Array<{ productId: string, quantity: number }> }} */
let cart = { key: 'default', items: [] };

/** @type {Array} */
let orders = [];

let createdAtSeq = 0;

function categoryById(id) {
  return categories.find((c) => c._id === id) || null;
}

function productRawById(id) {
  return products.find((p) => p._id === id) || null;
}

/**
 * Product as sent to clients — same shape as Mongoose populate.
 */
function toProductDTO(p) {
  if (!p) return null;
  const cat = categoryById(p.categoryId);
  return {
    _id: p._id,
    name: p.name,
    price: p.price,
    category: cat
      ? { _id: cat._id, name: cat.name, image: cat.image }
      : null,
    description: p.description,
    image: p.image,
    rating: p.rating,
    createdAt: p.createdAt ? p.createdAt.toISOString() : undefined
  };
}

function populateCart() {
  const items = cart.items.map((line) => {
    const p = productRawById(line.productId);
    return {
      productId: p ? toProductDTO(p) : null,
      quantity: line.quantity
    };
  });
  return { key: cart.key, items };
}

function initStore() {
  categories = CATEGORY_DEFS.map((c) => ({ ...c }));
  createdAtSeq = 0;
  products = PRODUCT_DEFS.map((p) => {
    createdAtSeq += 1;
    return {
      _id: p._id,
      name: p.name,
      price: p.price,
      categoryId: p.categoryId,
      description: p.description,
      image: p.image,
      rating: p.rating,
      createdAt: new Date(Date.now() - createdAtSeq * 1000)
    };
  });
  cart = { key: 'default', items: [] };
  orders = [];
  console.log('ShopEase: in-memory catalog loaded (' + products.length + ' products).');
}

function generateOrderNumber() {
  return `SE-${Date.now()}-${Math.floor(Math.random() * 10000)
    .toString()
    .padStart(4, '0')}`;
}

module.exports = {
  initStore,
  categoryById,
  productRawById,
  toProductDTO,
  getCategories: () => [...categories].sort((a, b) => a.name.localeCompare(b.name)),
  getProductsRaw: () => products,
  populateCart,
  getCartRef: () => cart,
  generateOrderNumber,
  pushOrder: (order) => {
    orders.push(order);
    return order;
  }
};
