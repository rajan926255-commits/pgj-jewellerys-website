import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Heart, ShoppingBag, User, Menu } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="navbar-top">
        <div className="nav-mobile-menu hidden lg-block">
          <Menu className="nav-icon" />
        </div>
        
        <Link to="/" className="nav-brand">
          <div className="nav-brand-logo">P</div>
          PGJ
        </Link>

        <div className="nav-links">
          <div className="nav-link-container">
            <Link to="/collections" className="nav-link">Collections</Link>
            <div className="mega-menu">
              <div className="mega-menu-section">
                <h4>By Category</h4>
                <div className="mega-menu-list">
                  <Link to="/collections" className="mega-menu-link">All Collections</Link>
                  <Link to="/collections" className="mega-menu-link">Diamond Necklaces</Link>
                  <Link to="/collections" className="mega-menu-link">Gold Rings</Link>
                  <Link to="/collections" className="mega-menu-link">Heritage Bangles</Link>
                  <Link to="/collections" className="mega-menu-link">Earrings & Studs</Link>
                </div>
              </div>
              <div className="mega-menu-section">
                <h4>Featured</h4>
                <div className="mega-menu-list">
                  <Link to="/bridal" className="mega-menu-link">The Bridal Edit</Link>
                  <Link to="/high-jewellery" className="mega-menu-link">High Jewellery</Link>
                </div>
                <img src="https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&q=80&w=400" alt="Featured" className="mega-menu-image" />
              </div>
            </div>
          </div>
          <div className="nav-link-container">
            <Link to="/bridal" className="nav-link">Bridal</Link>
          </div>
          <div className="nav-link-container">
            <Link to="/high-jewellery" className="nav-link">High Jewellery</Link>
          </div>
          <div className="nav-link-container">
            <Link to="/about" className="nav-link">House of PGJ</Link>
          </div>
          <div className="nav-link-container">
            <Link to="/appointment" className="nav-link">Book Appointment</Link>
          </div>
        </div>

        <div className="nav-icons">
          <Search className="nav-icon" size={20} />
          <User className="nav-icon" size={20} />
          <Heart className="nav-icon" size={20} />
          <ShoppingBag className="nav-icon" size={20} />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
