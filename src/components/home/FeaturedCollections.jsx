import React from 'react';
import './FeaturedCollections.css';
import FadeUp from '../FadeUp';

const FeaturedCollections = () => {
  const collections = [
    { title: "Rings", image: "/gold_ring.png", desc: "Elegance on your fingertips" },
    { title: "Necklaces", image: "/diamond_necklace.png", desc: "Statements of grace" },
    { title: "Bangles", image: "/gold_bangles.png", desc: "Tradition woven in gold" },
  ];

  return (
    <section className="collections-section container">
      <FadeUp>
        <div className="section-header">
          <h2 className="section-title">Curated Collections</h2>
          <p className="section-subtitle">Discover our masterfully crafted categories</p>
        </div>
      </FadeUp>

      <div className="collections-grid">
        {collections.map((col, index) => (
          <FadeUp key={index} delay={index * 0.2}>
            <div className="collection-card">
              <div className="collection-img-wrapper">
                {/* Fallback styling for images if not loaded yet */}
                <div className="img-placeholder" style={{backgroundImage: `url(${col.image})`}}></div>
              </div>
              <div className="collection-info">
                <h3>{col.title}</h3>
                <p>{col.desc}</p>
                <button className="btn-link">Explore</button>
              </div>
            </div>
          </FadeUp>
        ))}
      </div>
    </section>
  );
};

export default FeaturedCollections;
