import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';
import FadeUp from '../FadeUp';

const Hero = () => {
  return (
    <section className="hero-section">
      <div className="hero-overlay"></div>
      <div className="container hero-content">
        <FadeUp delay={0.2}>
          <span className="hero-subtitle">The Royal Heritage</span>
        </FadeUp>
        <FadeUp delay={0.4}>
          <h1 className="hero-title">Crafted for Timeless<br/>Celebrations</h1>
        </FadeUp>
        <FadeUp delay={0.6}>
          <p className="hero-description">
            Experience the pinnacle of Indian craftsmanship. 100% certified jewellery, hand-forged for your most precious moments.
          </p>
        </FadeUp>
        <FadeUp delay={0.8}>
          <div className="hero-cta-group">
            <Link to="/collections" className="btn btn-primary">Shop Collection</Link>
            <Link to="/appointment" className="btn btn-outline">Book Appointment</Link>
          </div>
        </FadeUp>
      </div>
    </section>
  );
};

export default Hero;
