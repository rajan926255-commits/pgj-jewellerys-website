import React from 'react';
import './BrandStory.css';
import FadeUp from '../FadeUp';

const BrandStory = () => {
  return (
    <section className="brand-story-section">
      <div className="container">
        <div className="story-grid">
          <FadeUp delay={0.2}>
            <div className="story-image-wrapper">
              <div className="story-image"></div>
              <div className="story-image-accent"></div>
            </div>
          </FadeUp>
          
          <FadeUp delay={0.4}>
            <div className="story-content">
              <h2 className="section-title">The House of PGJ</h2>
              <p className="story-text">
                For generations, PGJ has been the custodian of royal aesthetics, blending timeless Indian heritage with contemporary luxury. Every piece we forge is a testament to purity, trust, and unparalleled craftsmanship.
              </p>
              <p className="story-text">
                Our legacy is built on the foundation of 100% hallmarked gold and certified diamonds, ensuring that your celebrations are adorned with only the finest.
              </p>
              <button className="btn btn-primary mt-4">Discover Our Heritage</button>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
};

export default BrandStory;
