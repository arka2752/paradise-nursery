import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeItem, updateQuantity } from './CartSlice';
import { Link } from 'react-router-dom';

const CartItem = () => {
  const cartItems = useSelector(state => state.cart.items);
  const dispatch = useDispatch();

  const calculateTotalAmount = () => {
    return cartItems.reduce((total, item) => total + (item.cost * item.quantity), 0);
  };

  const calculateTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const handleIncrement = (item) => {
    dispatch(updateQuantity({ name: item.name, quantity: item.quantity + 1 }));
  };

  const handleDecrement = (item) => {
    if (item.quantity > 1) {
      dispatch(updateQuantity({ name: item.name, quantity: item.quantity - 1 }));
    } else {
      dispatch(removeItem(item.name));
    }
  };

  const handleRemove = (item) => {
    dispatch(removeItem(item.name));
  };

  return (
    <div className="page-container">
      <div className="cart-header">
        <h2>Your Shopping Cart</h2>
        <p className="cart-total-info">Total Plants: {calculateTotalItems()}</p>
      </div>

      <div className="cart-items">
        {cartItems.length === 0 ? (
          <p style={{ textAlign: 'center', fontSize: '1.2rem' }}>Your cart is empty.</p>
        ) : (
          cartItems.map(item => (
            <div key={item.name} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item-image" />
              <div className="cart-item-details">
                <h3 className="cart-item-name">{item.name}</h3>
                <p className="cart-item-price">${item.cost}</p>
                <div className="cart-item-actions">
                  <button className="quantity-btn" onClick={() => handleDecrement(item)}>-</button>
                  <span className="quantity-display">{item.quantity}</span>
                  <button className="quantity-btn" onClick={() => handleIncrement(item)}>+</button>
                </div>
              </div>
              <div className="cart-item-total">
                ${(item.cost * item.quantity).toFixed(2)}
              </div>
              <button className="delete-btn" onClick={() => handleRemove(item)}>Delete</button>
            </div>
          ))
        )}
      </div>

      <div className="cart-summary">
        <div className="cart-summary-total">
          Total Cost: ${calculateTotalAmount().toFixed(2)}
        </div>
        <div className="cart-actions">
          <Link to="/products" className="continue-btn">
            Continue Shopping
          </Link>
          <button className="checkout-btn" onClick={() => alert('Checkout - Coming Soon!')}>
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
