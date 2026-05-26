import React from 'react';
import Hero from '../components/home/Hero';
import TrustStrip from '../components/home/TrustStrip';
import FeaturedCollections from '../components/home/FeaturedCollections';
import ProductShowcase from '../components/home/ProductShowcase';
import BrandStory from '../components/home/BrandStory';

const Home = () => {
  return (
    <div className="home-page">
      <Hero />
      <TrustStrip />
      <FeaturedCollections />
      <ProductShowcase />
      <BrandStory />
    </div>
  );
};

export default Home;
