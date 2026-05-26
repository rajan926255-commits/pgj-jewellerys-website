import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import './Pages.css';

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id));
  const [activeImage, setActiveImage] = useState(0);

  if (!product) {
    return (
      <div className="page-container container text-center">
        <h2>Product not found</h2>
        <Link to="/collections" className="btn btn-primary" style={{ marginTop: '2rem' }}>Back to Collections</Link>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="container animate-fade-up">
        <div className="product-detail-layout">
          <div className="product-gallery">
            <img 
              src={product.images[activeImage]} 
              alt={product.name} 
              className="product-main-image" 
            />
            <div className="flex gap-4">
              {product.images.map((img, idx) => (
                <button 
                  key={idx} 
                  onClick={() => setActiveImage(idx)}
                  style={{ 
                    width: '80px', 
                    aspectRatio: '4/5', 
                    border: activeImage === idx ? '2px solid var(--color-gold-antique)' : 'var(--border-light)'
                  }}
                >
                  <img src={img} alt={`${product.name} view ${idx + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </button>
              ))}
            </div>
          </div>
          
          <div className="product-detail-info">
            <p className="text-gold" style={{ textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem' }}>
              {product.collection.replace('-', ' ')}
            </p>
            <h1 className="product-detail-title">{product.name}</h1>
            <p className="product-detail-price">{product.price}</p>
            
            <p className="product-detail-desc">{product.description}</p>
            
            <div className="spec-list">
              {product.specifications.map((spec, idx) => (
                <div className="spec-item" key={idx}>
                  <span className="spec-label">{spec.label}</span>
                  <span className="spec-value">{spec.value}</span>
                </div>
              ))}
            </div>
            
            <div className="product-actions">
              <button className="btn btn-primary" style={{ flex: 1 }}>Add to Bag</button>
              <Link to="/appointment" className="btn btn-outline" style={{ flex: 1 }}>Book Viewing</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
