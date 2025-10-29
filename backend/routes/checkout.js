const express = require('express');
const router = express.Router();
const CartItem = require('../models/CartItem');

const fetchProductById = async (id) => {
  const response = await fetch(`https://fakestoreapi.com/products/${id}`);
  if (!response.ok) return null;
  const item = await response.json();
  return {
    id: item.id,
    name: item.title,
    price: item.price,
  };
};

router.post('/', async (req, res) => {
  try {
    const { name, email, cartItems } = req.body;

    if (!name || !email) {
      return res.status(400).json({ error: 'Name and email are required' });
    }

    if (!cartItems || !Array.isArray(cartItems) || cartItems.length === 0) {
      return res.status(400).json({ error: 'Cart items are required' });
    }

    let total = 0;
    const receiptItems = [];

    for (const item of cartItems) {
      const product = await fetchProductById(item.productId);
      if (product) {
        const itemTotal = product.price * item.quantity;
        total += itemTotal;
        receiptItems.push({
          name: product.name,
          price: product.price,
          quantity: item.quantity,
          subtotal: itemTotal
        });
      }
    }

    const receipt = {
      orderId: `ORD-${Date.now()}`,
      customer: {
        name,
        email
      },
      items: receiptItems,
      total: total.toFixed(2),
      timestamp: new Date().toISOString()
    };

    await CartItem.deleteMany({});

    res.json(receipt);
  } catch (error) {
    console.error('Error processing checkout:', error);
    res.status(500).json({ error: 'Failed to process checkout' });
  }
});

module.exports = router;

