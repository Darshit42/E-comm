import React from 'react';
import './Header.css';

function Header({ cartItemCount, onCartClick }) {
  return (
    <header className="header">
      <div className="header-container">
        <h1 className="logo">E - Commerce website</h1>
        <button className="cart-button" onClick={onCartClick}>
          Cart ({cartItemCount})
        </button>
      </div>
    </header>
  );
}

export default Header;

