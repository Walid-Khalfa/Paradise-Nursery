import React from 'react';
import { Link } from 'react-router-dom';
import Header from './Header';
import './App.css';

function CheckoutPage() {
  return (
    <div>
      <Header cartItemCount={0} />
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h1>Thank You!</h1>
        <p>Your order has been placed successfully.</p>
        <Link to="/products">
          <button>Continue Shopping</button>
        </Link>
      </div>
    </div>
  );
}

export default CheckoutPage;
