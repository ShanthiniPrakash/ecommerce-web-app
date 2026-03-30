/**
 * Product controller — list with filters/sort and single product (in-memory store).
 */
const store = require('../data/store');

exports.getProducts = (req, res) => {
  try {
    const { category, priceMin, priceMax, sort } = req.query;
    let list = store.getProductsRaw().map((p) => store.toProductDTO(p));

    if (category) {
      list = list.filter((p) => p.category && String(p.category._id) === String(category));
    }
    if (priceMin !== undefined && priceMin !== '') {
      const n = Number(priceMin);
      list = list.filter((p) => p.price >= n);
    }
    if (priceMax !== undefined && priceMax !== '') {
      const n = Number(priceMax);
      list = list.filter((p) => p.price <= n);
    }

    if (sort === 'price_asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sort === 'price_desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sort === 'name_asc') {
      list.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === 'name_desc') {
      list.sort((a, b) => b.name.localeCompare(a.name));
    } else {
      list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getProductById = (req, res) => {
  try {
    const p = store.productRawById(req.params.id);
    if (!p) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.json(store.toProductDTO(p));
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
