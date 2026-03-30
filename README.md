# ShopEase — Full-Stack E-Commerce

HTML5, Bootstrap 4, jQuery frontend with Node.js and Express. **No database required.**

- **Backend data** is kept in **JavaScript memory** (`backend/data/store.js`). Restarting the server resets the catalog seed and clears the cart (orders in memory are also cleared).

## Prerequisites

- **Node.js** 14 or newer

## Quick start

```bash
cd backend
npm install
npm start
```

Alternatively, from the repository root:

```bash
npm start
```

Open **http://localhost:5000** (or the port in `backend/.env`).

## API endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/products` | List products (query: `category`, `priceMin`, `priceMax`, `sort`) |
| GET | `/products/:id` | Single product |
| GET | `/categories` | All categories |
| POST | `/cart` | Body: `{ productId, quantity }` |
| GET | `/cart` | Current cart |
| PUT | `/cart/:id` | Update quantity (id = product id); body: `{ quantity }` |
| DELETE | `/cart/:id` | Remove line item |
| POST | `/order` | Place order from cart; body: billing fields |

## Project layout

- `frontend/` — static HTML, `css/style.css`, `js/*.js`
- `backend/` — `server.js`, `data/store.js`, `controllers/`, `routes/`
