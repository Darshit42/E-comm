const express = require('express');
const router = express.Router();

const fetchFromFakeStore = async () => {
  try {
    const response = await fetch('https://fakestoreapi.com/products');
    const data = await response.json();
    
    const products = data.map((item) => ({
      id: item.id,
      name: item.title,
      price: item.price,
      description: item.description.substring(0, 100) + '...',
      image: item.image
    }));
    
    return products;
  } catch (error) {
    console.error('Error fetching from Fake Store API:', error);
    throw error;
  }
};

router.get('/', async (req, res) => {
  try {
    const products = await fetchFromFakeStore();
    res.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

router.get('/:id', async (req, res) => {
  try {
    const response = await fetch(`https://fakestoreapi.com/products/${parseInt(req.params.id)}`);
    if (!response.ok) {
      return res.status(404).json({ error: 'Product not found' });
    }
    const item = await response.json();
    const product = {
      id: item.id,
      name: item.title,
      price: item.price,
      description: item.description,
      image: item.image
    };
    res.json(product);
  } catch (error) {
    console.error('Error fetching product:', error);
    res.status(500).json({ error: 'Failed to fetch product' });
  }
});

module.exports = router;
