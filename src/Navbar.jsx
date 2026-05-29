import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { ShoppingCart } from 'lucide-react';

const Navbar = () => {
  const cartItems = useSelector(state => state.cart.items);
  const totalQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/" className="nav-link" style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--primary-color)' }}>
          Paradise Nursery
        </Link>
      </div>
      <div className="nav-links">
        <Link to="/products" className="nav-link">Plants</Link>
        <Link to="/cart" className="nav-link">
          <div className="cart-icon-container">
            <ShoppingCart size={28} />
            {totalQuantity >= 0 && (
              <span className="cart-badge">{totalQuantity}</span>
            )}
          </div>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
