import React from 'react';
import { Heart, Search } from 'lucide-react';
import './ProductShowcase.css';
import FadeUp from '../FadeUp';

const ProductShowcase = () => {
  const products = [
    { name: "The Imperial Emerald Drop", price: "₹ 4,50,000", image: "/diamond_necklace.png", tag: "New Arrival" },
    { name: "Royal Gold Solitaire", price: "₹ 1,25,000", image: "/gold_ring.png", tag: "Best Seller" },
    { name: "Heritage Kundan Bangles", price: "₹ 3,75,000", image: "/gold_bangles.png", tag: "Bridal Edit" }
  ];

  return (
    <section className="showcase-section">
      <div className="container">
        <FadeUp>
          <div className="section-header">
            <h2 className="section-title">Signature Pieces</h2>
            <p className="section-subtitle">Exquisite designs for the discerning</p>
          </div>
        </FadeUp>

        <div className="showcase-grid">
          {products.map((product, index) => (
            <FadeUp key={index} delay={index * 0.2}>
              <div className="product-card">
                <div className="product-image-container">
                  <div className="product-badge">{product.tag}</div>
                  <div className="product-img" style={{backgroundImage: `url(${product.image})`}}></div>
                  <div className="product-overlay">
                    <button className="icon-btn"><Heart size={20} /></button>
                    <button className="icon-btn"><Search size={20} /></button>
                  </div>
                </div>
                <div className="product-details">
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-price">{product.price}</p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
        
        <FadeUp delay={0.6}>
          <div className="text-center" style={{marginTop: 'var(--space-6)'}}>
            <button className="btn btn-outline">View All Masterpieces</button>
          </div>
        </FadeUp>
      </div>
    </section>
  );
};

export default ProductShowcase;
