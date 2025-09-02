import React from 'react';
import Header from './Header';
import { useCart } from './CartContext';
import './App.css';

const products = [
  {
    id: 1,
    name: 'Monstera Deliciosa',
    price: 35.00,
    image: 'images/Monstera Deliciosa.png',
    category: 'Tropical',
  },
  {
    id: 2,
    name: 'Snake Plant',
    price: 25.00,
    image: 'images/Snake Plant.jpg',
    category: 'Low Light',
  },
  {
    id: 3,
    name: 'Pothos',
    price: 18.00,
    image: 'images/Pothos.jpg',
    category: 'Vining',
  },
  {
    id: 4,
    name: 'ZZ Plant',
    price: 30.00,
    image: 'images/ZZ Plant.jpg',
    category: 'Low Light',
  },
  {
    id: 5,
    name: 'Fiddle Leaf Fig',
    price: 60.00,
    image: 'images/Fiddle Leaf Fig.jpg',
    category: 'Tropical',
  },
  {
    id: 6,
    name: 'Spider Plant',
    price: 20.00,
    image: 'images/Spider Plant.jpg',
    category: 'Vining',
  },
];

function ProductListingPage() {
  const { addToCart, getTotalItems } = useCart();
  const cartItemCount = getTotalItems();

  return (
    <div>
      <Header cartItemCount={cartItemCount} />
      <h1>Our Plants</h1>
      <div className="product-list">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>Price: ${product.price.toFixed(2)}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductListingPage;
