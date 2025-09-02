import React from 'react';
import { Link } from 'react-router-dom';
import { FaShoppingCart } from 'react-icons/fa'; // Assuming react-icons is installed

function Header({ cartItemCount }) {
  return (
    <header className="app-header">
      <nav>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/cart">
          <FaShoppingCart /> {cartItemCount}
        </Link>
      </nav>
    </header>
  );
}

export default Header;
