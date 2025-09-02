import React from 'react';
import Header from './Header';
import { useCart } from './CartContext';
import { Link, useNavigate } from 'react-router-dom';
import './App.css';

function ShoppingCartPage() {
  const { cartItems, updateQuantity, removeFromCart, getTotalItems, getTotalCost, clearCart } = useCart();
  const cartItemCount = getTotalItems();
  const navigate = useNavigate();

  const handleCheckout = () => {
    clearCart();
    navigate('/checkout');
  };

  return (
    <div>
      <Header cartItemCount={cartItemCount} />
      <h1>Your Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <div className="cart-empty">
          <p>Your cart is empty.</p>
          <Link to="/products">
            <button>Continue Shopping</button>
          </Link>
        </div>
      ) : (
        <div className="cart-details">
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <img src={item.image} alt={item.name} className="cart-item-thumbnail" />
              <div className="cart-item-info">
                <h3>{item.name}</h3>
                <p>Unit Price: ${item.price.toFixed(2)}</p>
                <p>Total: ${(item.price * item.quantity).toFixed(2)}</p>
                <div className="quantity-controls">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                </div>
                <button onClick={() => removeFromCart(item.id)} className="remove-button">Remove</button>
              </div>
            </div>
          ))}
          <div className="cart-summary">
            <p>Total Items in Cart: {getTotalItems()}</p>
            <p>Total Cost: ${getTotalCost().toFixed(2)}</p>
            <Link to="/products">
              <button>Continue Shopping</button>
            </Link>
            <button className="checkout-button" onClick={handleCheckout}>Checkout</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ShoppingCartPage;