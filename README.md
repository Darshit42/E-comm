# Mock E‑Commerce Cart 

A minimal full‑stack shopping cart showcasing core e‑commerce flows: product listing, add/remove to cart, totals, and a mock checkout. Built with React (Vite) on the frontend, Node/Express on the backend, and MongoDB. Product data is fetched live from Fake Store API.

## Features
- Product listing from Fake Store API (no local product DB)
- Add to cart, remove, update quantity
- Cart total calculation
- Checkout form (name, email) and receipt modal
- Responsive, modern UI
- Error handling and basic validation

## Tech Stack
- Backend: Node.js, Express, MongoDB (Mongoose)
- Frontend: React (Vite), Axios, CSS
- Data Source: Fake Store API


```
frontend (Vite/React) → backend (Express) → Fake Store API (products)
                                   ↓
                               MongoDB (cart)
```

## API Endpoints

### Products (proxied to Fake Store API)
- GET `/api/products` → list products (mapped to `{ id, name, price, description, image }`)
- GET `/api/products/:id` → single product (mapped shape)

### Cart (MongoDB persistence)
- POST `/api/cart` → body `{ productId, qty }` (create/update item)
- GET `/api/cart` → returns `{ items: [...], total }`
- DELETE `/api/cart/:id` → remove cart item by id

### Checkout
- POST `/api/checkout` → body `{ name, email, cartItems }` → returns receipt `{ orderId, customer, items, total, timestamp }` and clears the cart

## Files
- Backend
  - `backend/server.js` (Express app + Mongo connection)
  - `backend/routes/products.js` (proxies Fake Store API)
  - `backend/routes/cart.js` (cart CRUD using MongoDB)
  - `backend/routes/checkout.js` (computes receipt, clears cart)
  - `backend/models/CartItem.js`
- Frontend
  - `frontend/src/App.jsx` (app shell)
  - `frontend/src/api.js` (Axios client)
  - Components: `ProductsGrid`, `Cart`, `CheckoutModal`, `Header`

## Project Structure
```
Nexora/
├─ backend/
│  ├─ models/
│  │  └─ CartItem.js
│  ├─ routes/
│  │  ├─ products.js
│  │  ├─ cart.js
│  │  └─ checkout.js
│  ├─ server.js
│  └─ package.json
├─ frontend/
│  ├─ src/
│  │  ├─ components/
│  │  ├─ api.js
│  │  ├─ App.jsx
│  │  └─ main.jsx
│  ├─ vite.config.js
│  └─ package.json
└─ README.md
```
