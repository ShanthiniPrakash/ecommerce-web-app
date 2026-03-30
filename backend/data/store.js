/**
 * In-memory data store (pure JavaScript — no database).
 * Same response shapes as the previous Mongoose API for the frontend.
 */

const CATEGORY_DEFS = [
  {
    _id: 'cat-electronics',
    name: 'Electronics',
    image: 'https://via.placeholder.com/600x400?text=Electronics'
  },
  {
    _id: 'cat-fashion',
    name: 'Fashion',
    image: 'https://via.placeholder.com/600x400?text=Fashion'
  },
  {
    _id: 'cat-home',
    name: 'Home & Living',
    image: 'https://via.placeholder.com/600x400?text=Home+Living'
  },
  {
    _id: 'cat-sports',
    name: 'Sports',
    image: 'https://via.placeholder.com/600x400?text=Sports'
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
    image: 'https://via.placeholder.com/600x400?text=Headphones',
    rating: 4.5
  },
  {
    _id: 'prod-002',
    name: 'Smart Watch Series X',
    price: 249.0,
    categoryId: E,
    description: 'Fitness tracking, heart rate monitor, and AMOLED display.',
    image: 'https://via.placeholder.com/600x400?text=Smart+Watch',
    rating: 4.8
  },
  {
    _id: 'prod-003',
    name: 'Portable Bluetooth Speaker',
    price: 79.5,
    categoryId: E,
    description: 'Waterproof speaker with deep bass and 12h playtime.',
    image: 'https://via.placeholder.com/600x400?text=Speaker',
    rating: 4.2
  },
  {
    _id: 'prod-004',
    name: 'Classic Denim Jacket',
    price: 89.99,
    categoryId: F,
    description: 'Comfortable fit denim jacket for all seasons.',
    image: 'https://via.placeholder.com/600x400?text=Denim+Jacket',
    rating: 4.6
  },
  {
    _id: 'prod-005',
    name: 'Cotton Summer Dress',
    price: 59.0,
    categoryId: F,
    description: 'Lightweight breathable cotton dress.',
    image: 'https://via.placeholder.com/600x400?text=Summer+Dress',
    rating: 4.4
  },
  {
    _id: 'prod-006',
    name: 'Leather Sneakers',
    price: 119.0,
    categoryId: F,
    description: 'Premium leather sneakers with cushioned sole.',
    image: 'https://via.placeholder.com/600x400?text=Sneakers',
    rating: 4.7
  },
  {
    _id: 'prod-007',
    name: 'Ceramic Table Lamp',
    price: 45.99,
    categoryId: H,
    description: 'Minimalist ceramic lamp for bedside or desk.',
    image: 'https://via.placeholder.com/600x400?text=Table+Lamp',
    rating: 4.3
  },
  {
    _id: 'prod-008',
    name: 'Velvet Throw Pillow Set',
    price: 34.5,
    categoryId: H,
    description: 'Set of two soft velvet decorative pillows.',
    image: 'https://via.placeholder.com/600x400?text=Pillows',
    rating: 4.1
  },
  {
    _id: 'prod-009',
    name: 'Yoga Mat Premium',
    price: 42.0,
    categoryId: S,
    description: 'Non-slip extra thick yoga mat with carrying strap.',
    image: 'https://via.placeholder.com/600x400?text=Yoga+Mat',
    rating: 4.9
  },
  {
    _id: 'prod-010',
    name: 'Running Shoes Air',
    price: 139.99,
    categoryId: S,
    description: 'Lightweight running shoes with responsive cushioning.',
    image: 'https://via.placeholder.com/600x400?text=Running+Shoes',
    rating: 4.8
  },
  {
    _id: 'prod-011',
    name: 'Stainless Water Bottle',
    price: 28.0,
    categoryId: S,
    description: 'Insulated 32oz bottle keeps drinks cold 24 hours.',
    image: 'https://via.placeholder.com/600x400?text=Water+Bottle',
    rating: 4.5
  },
  {
    _id: 'prod-012',
    name: '4K Action Camera',
    price: 299.0,
    categoryId: E,
    description: 'Waterproof 4K camera with stabilization.',
    image: 'https://via.placeholder.com/600x400?text=Action+Camera',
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
