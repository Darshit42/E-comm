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
    image: item.image,
  };
};

// POST /api/cart - Add item to cart
router.post('/', async (req, res) => {
  try {
    const { productId, qty } = req.body;

    if (!productId || !qty) {
      return res.status(400).json({ error: 'productId and qty are required' });
    }

    const product = await fetchProductById(productId);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }

    let cartItem = await CartItem.findOne({ productId });
    
    if (cartItem) {
      cartItem.quantity = qty;
      await cartItem.save();
    } else {
      cartItem = await CartItem.create({ productId, quantity: qty });
    }

    res.json(cartItem);
  } catch (error) {
    console.error('Error adding to cart:', error);
    res.status(500).json({ error: 'Failed to add item to cart' });
  }
});

// GET /api/cart - Get cart with total
router.get('/', async (req, res) => {
  try {
    const cartItems = await CartItem.find();
    const cartWithDetails = [];

    let total = 0;

    for (const item of cartItems) {
      const product = await fetchProductById(item.productId);
      if (product) {
        const itemTotal = product.price * item.quantity;
        total += itemTotal;
        cartWithDetails.push({
          id: item._id,
          productId: item.productId,
          name: product.name,
          price: product.price,
          quantity: item.quantity,
          subtotal: itemTotal,
          image: product.image
        });
      }
    }

    res.json({
      items: cartWithDetails,
      total: total.toFixed(2)
    });
  } catch (error) {
    console.error('Error fetching cart:', error);
    res.status(500).json({ error: 'Failed to fetch cart' });
  }
});

// DELETE /api/cart/:id - Remove item from cart
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const cartItem = await CartItem.findByIdAndDelete(id);
    
    if (!cartItem) {
      return res.status(404).json({ error: 'Cart item not found' });
    }

    res.json({ message: 'Item removed from cart successfully' });
  } catch (error) {
    console.error('Error removing from cart:', error);
    res.status(500).json({ error: 'Failed to remove item from cart' });
  }
});

module.exports = router;

