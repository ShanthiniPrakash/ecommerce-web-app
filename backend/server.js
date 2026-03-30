/**
 * ShopEase Express server — REST APIs and static frontend (single origin).
 * Data: in-memory JavaScript store (no database).
 */

require('dotenv').config();
const express = require('express');
const path = require('path');
const cors = require('cors');
const store = require('./data/store');

const productRoutes = require('./routes/productRoutes');
const categoryRoutes = require('./routes/categoryRoutes');
const cartRoutes = require('./routes/cartRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Initialize in-memory store
store.initStore();

app.use(cors());
app.use(express.json());

// API Routes (must match frontend fetch() paths)
app.use('/products', productRoutes);
app.use('/categories', categoryRoutes);
app.use('/cart', cartRoutes);
app.use('/order', orderRoutes);

// Serve frontend static files
const frontendPath = path.join(__dirname, '..', 'frontend');
app.use(express.static(frontendPath));

// Homepage route
app.get('/', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

// Optional: handle other frontend pages
app.get('/:page', (req, res) => {
  const page = req.params.page;
  res.sendFile(path.join(frontendPath, page));
});

app.listen(PORT, () => {
  console.log(`ShopEase server running at http://localhost:${PORT}`);
});