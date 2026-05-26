import React from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import './Pages.css';

const Bridal = () => {
  const bridalProducts = products.filter(p => p.collection === 'bridal');

  return (
    <div className="page-container" style={{ paddingTop: 0 }}>
      <div className="hero-banner" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?auto=format&fit=crop&q=80&w=1600)' }}>
        <div className="hero-banner-content animate-fade-up">
          <h1 className="hero-banner-title font-cinzel">The Bridal Collection</h1>
          <p className="hero-banner-text">Timeless elegance crafted for your most precious moments.</p>
        </div>
      </div>
      
      <div className="container animate-fade-up delay-200">
        <h2 className="text-center font-cinzel" style={{ fontSize: '2.5rem', marginBottom: '3rem' }}>Curated Masterpieces</h2>
        <div className="products-grid">
          {bridalProducts.map(product => (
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

export default Bridal;
