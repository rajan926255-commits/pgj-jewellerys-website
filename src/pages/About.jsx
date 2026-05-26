import React from 'react';
import './Pages.css';

const About = () => {
  return (
    <div className="page-container" style={{ paddingTop: 0 }}>
      <div className="hero-banner" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=1600)' }}>
        <div className="hero-banner-content animate-fade-up">
          <h1 className="hero-banner-title font-cinzel">House of PGJ</h1>
          <p className="hero-banner-text">A legacy of trust, purity, and unparalleled craftsmanship spanning decades.</p>
        </div>
      </div>
      
      <div className="container animate-fade-up delay-200" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
        <h2 className="font-cinzel" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Our Heritage</h2>
        <p style={{ fontSize: '1.125rem', lineHeight: '1.8', marginBottom: '2rem', color: 'var(--color-black-light)' }}>
          Founded on the principles of purity and trust, House of PGJ has been crafting extraordinary jewellery that celebrates life's most precious moments. Every piece is a testament to India's rich cultural heritage, blended seamlessly with modern aesthetics.
        </p>
        <p style={{ fontSize: '1.125rem', lineHeight: '1.8', color: 'var(--color-black-light)' }}>
          Our master artisans pour generations of skill into every creation, ensuring that when you take home a PGJ piece, you are taking home a timeless heirloom. We source only the finest diamonds, gemstones, and purest gold to craft jewellery that you will cherish forever.
        </p>
      </div>
    </div>
  );
};

export default About;
