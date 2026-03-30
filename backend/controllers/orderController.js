/**
 * Order controller — create order from cart and clear cart (in-memory store).
 */
const store = require('../data/store');

exports.createOrder = (req, res) => {
  try {
    const cart = store.getCartRef();
    if (!cart.items.length) {
      return res.status(400).json({ message: 'Cart is empty' });
    }

    const {
      firstName,
      lastName,
      phone,
      email,
      address,
      address2,
      country,
      zip,
      city,
      notes
    } = req.body;

    if (!email || !firstName || !lastName) {
      return res.status(400).json({ message: 'Missing required billing fields' });
    }

    let total = 0;
    const orderItems = [];

    for (const line of cart.items) {
      const p = store.productRawById(line.productId);
      if (!p) continue;
      const lineTotal = p.price * line.quantity;
      total += lineTotal;
      orderItems.push({
        productId: p._id,
        name: p.name,
        quantity: line.quantity,
        price: p.price,
        image: p.image
      });
    }

    const order = {
      _id: 'ord-' + Date.now(),
      orderNumber: store.generateOrderNumber(),
      email,
      status: 'Processing',
      total,
      notes: notes || '',
      items: orderItems,
      billing: {
        firstName,
        lastName,
        phone,
        email,
        address,
        address2,
        country,
        zip,
        city
      },
      createdAt: new Date()
    };

    store.pushOrder(order);
    cart.items = [];

    res.status(201).json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
