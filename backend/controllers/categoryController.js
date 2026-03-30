/**
 * Category controller — list all categories (in-memory store).
 */
const store = require('../data/store');

exports.getCategories = (req, res) => {
  try {
    res.json(store.getCategories());
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
