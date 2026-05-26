import React from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import './Pages.css';

const HighJewellery = () => {
  const highJewellery = products.filter(p => p.collection === 'high-jewellery');

  return (
    <div className="page-container" style={{ paddingTop: 0 }}>
      <div className="hero-banner" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1599643478524-fb66f7ca165b?auto=format&fit=crop&q=80&w=1600)' }}>
        <div className="hero-banner-content animate-fade-up">
          <h1 className="hero-banner-title font-cinzel">High Jewellery</h1>
          <p className="hero-banner-text">Exceptional, one-of-a-kind creations representing the pinnacle of craftsmanship.</p>
        </div>
      </div>
      
      <div className="container animate-fade-up delay-200">
        <h2 className="text-center font-cinzel" style={{ fontSize: '2.5rem', marginBottom: '3rem' }}>Exclusive Creations</h2>
        <div className="products-grid">
          {highJewellery.map(product => (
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

export default HighJewellery;
