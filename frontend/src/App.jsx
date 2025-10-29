import { useState } from 'react';
import './App.css';
import Header from './components/Header';
import ProductsGrid from './components/ProductsGrid';
import Cart from './components/Cart';
import CheckoutModal from './components/CheckoutModal';

function App() {
  const [cartItems, setCartItems] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [receipt, setReceipt] = useState(null);

  const handleAddToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(item => item.productId === product.id);
      if (existingItem) {
        return prevItems.map(item =>
          item.productId === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prevItems, { productId: product.id, quantity: 1, ...product }];
    });
  };

  const handleRemoveFromCart = (id) => {
    setCartItems(prevItems => prevItems.filter(item => (item._id || item.productId) !== id));
  };

  const handleUpdateQuantity = (id, newQuantity) => {
    if (newQuantity <= 0) {
      handleRemoveFromCart(id);
      return;
    }
    setCartItems(prevItems =>
      prevItems.map(item =>
        (item._id || item.productId) === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleCheckout = (receiptData) => {
    setReceipt(receiptData);
    setCartItems([]);
    setShowCheckout(false);
  };

  return (
    <div className="App">
      <Header 
        cartItemCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        onCartClick={() => setShowCart(true)}
      />
      
      <div className="container">
        {!showCart ? (
          <ProductsGrid onAddToCart={handleAddToCart} />
        ) : (
          <Cart
            items={cartItems}
            onRemove={handleRemoveFromCart}
            onUpdateQuantity={handleUpdateQuantity}
            onCheckout={() => setShowCheckout(true)}
            onBack={() => setShowCart(false)}
          />
        )}
      </div>

      {showCheckout && (
        <CheckoutModal
          cartItems={cartItems}
          onClose={() => setShowCheckout(false)}
          onCheckout={handleCheckout}
        />
      )}

      {receipt && (
        <div className="receipt-overlay" onClick={() => setReceipt(null)}>
          <div className="receipt-modal" onClick={(e) => e.stopPropagation()}>
            <h2>✅ Order Confirmed!</h2>
            <div className="receipt-content">
              <p><strong>Order ID:</strong> {receipt.orderId}</p>
              <p><strong>Customer:</strong> {receipt.customer.name}</p>
              <p><strong>Email:</strong> {receipt.customer.email}</p>
              <p><strong>Date:</strong> {new Date(receipt.timestamp).toLocaleString()}</p>
              <hr />
              <h3>Items:</h3>
              {receipt.items.map((item, idx) => (
                <div key={idx} className="receipt-item">
                  <span>{item.name} x{item.quantity}</span>
                  <span>${item.subtotal.toFixed(2)}</span>
                </div>
              ))}
              <hr />
              <div className="receipt-total">
                <strong>Total: ${receipt.total}</strong>
              </div>
            </div>
            <button onClick={() => setReceipt(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
