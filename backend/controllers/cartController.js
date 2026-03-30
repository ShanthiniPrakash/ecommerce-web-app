/**
 * Cart controller — get, add, update quantity, remove (in-memory store).
 */
const store = require('../data/store');

exports.getCart = (req, res) => {
  try {
    res.json(store.populateCart());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.addToCart = (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;
    if (!productId) {
      return res.status(400).json({ message: 'productId is required' });
    }
    const product = store.productRawById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const cart = store.getCartRef();
    const idx = cart.items.findIndex((i) => i.productId === productId);
    const qty = Math.max(1, Number(quantity) || 1);

    if (idx >= 0) {
      cart.items[idx].quantity += qty;
    } else {
      cart.items.push({ productId, quantity: qty });
    }
    res.json(store.populateCart());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateCartItem = (req, res) => {
  try {
    const { id } = req.params;
    const { quantity } = req.body;
    const qty = Number(quantity);
    if (qty < 1 || Number.isNaN(qty)) {
      return res.status(400).json({ message: 'quantity must be at least 1' });
    }

    const cart = store.getCartRef();
    const item = cart.items.find((i) => i.productId === id);
    if (!item) {
      return res.status(404).json({ message: 'Cart item not found' });
    }
    item.quantity = qty;
    res.json(store.populateCart());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteCartItem = (req, res) => {
  try {
    const { id } = req.params;
    const cart = store.getCartRef();
    cart.items = cart.items.filter((i) => i.productId !== id);
    res.json(store.populateCart());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
