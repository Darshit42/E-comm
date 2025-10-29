# Setup Guide


### Step 1: Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create .env file with these variables:
# PORT
# MONGODB_URI

# Start the backend server
npm run dev
```

Backend will run on `http://localhost:5000`

### Step 2: Frontend Setup

Open a new terminal:

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

Frontend will run on `http://localhost:5173`

### Step 3: Open Browser


## 📋 What's Included

### Backend APIs
- GET /api/products - List all products
- POST /api/cart - Add item to cart
- DELETE /api/cart/:id - Remove item from cart
- GET /api/cart - Get cart with total
- POST /api/checkout - Process checkout with receipt

### Frontend Features 
- Products grid 
- Add to cart functionality
- Cart view with quantity controls
- Remove items from cart
- Checkout form (name & email)
- Receipt modal after checkout
- Responsive design (mobile-friendly)


main/
├── backend/
│   ├── models/          # MongoDB models
│   ├── routes/          # API routes
│   ├── server.js        # Main server file
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── api.js       # API client
│   │   ├── App.jsx      # Main app
│   │   └── main.jsx     # Entry point
│   └── package.json
└── README.md
```