import React from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import './Pages.css';

const Collections = () => {
  return (
    <div className="page-container">
      <div className="container animate-fade-up">
        <h1 className="page-title">Our Collections</h1>
        <p className="page-subtitle">Discover the epitome of luxury and craftsmanship.</p>
        
        <div className="products-grid">
          {products.map(product => (
            <Link to={`/product/${product.id}`} key={product.id} className="product-card">
              <div className="product-image-container">
                <img src={product.images[0]} alt={product.name} className="product-image" />
              </div>
              <div className="product-info">
                <h3 className="product-name font-serif">{product.name}</h3>
                <p className="product-price">{product.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Collections;
