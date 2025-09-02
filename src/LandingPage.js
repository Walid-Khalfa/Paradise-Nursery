import React from 'react';
import { Link } from 'react-router-dom';
import './App.css'; // Import App.css for styling

function LandingPage() {
  return (
    <div className="landing-page">
      <div className="landing-content">
        <h1>Paradise Nursery</h1>
        <p>Welcome to Paradise Nursery, your one-stop shop for beautiful and healthy houseplants. We offer a wide variety of plants to bring life and tranquility into your home. Explore our collection and find the perfect green companion today!</p>
        <Link to="/products">
          <button>Get Started</button>
        </Link>
      </div>
    </div>
  );
}

export default LandingPage;
