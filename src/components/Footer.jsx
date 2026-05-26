import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';
import './Footer.css';
import FadeUp from './FadeUp';

// Custom SVG Icons because the installed version of lucide-react has missing social icons
const Instagram = ({ size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Facebook = ({ size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const Twitter = ({ size = 24, ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <FadeUp delay={0.1}>
            <div className="footer-brand">
              <div className="footer-logo">
                <div className="footer-logo-mark">P</div>
                PGJ
              </div>
              <p className="footer-desc">
                Crafting royal elegance since inception. Discover the pinnacle of Indian luxury jewellery.
              </p>
              <div className="social-links">
                <a href="#" className="social-icon"><Instagram size={20} /></a>
                <a href="#" className="social-icon"><Facebook size={20} /></a>
                <a href="#" className="social-icon"><Twitter size={20} /></a>
              </div>
            </div>
          </FadeUp>

          <FadeUp delay={0.2}>
            <div className="footer-links-group">
              <h4 className="footer-title">Collections</h4>
              <ul>
                <li><Link to="/bridal">Bridal Jewellery</Link></li>
                <li><Link to="/necklaces">Diamond Necklaces</Link></li>
                <li><Link to="/rings">Gold Rings</Link></li>
                <li><Link to="/bangles">Heritage Bangles</Link></li>
                <li><Link to="/daily">Everyday Elegance</Link></li>
              </ul>
            </div>
          </FadeUp>

          <FadeUp delay={0.3}>
            <div className="footer-links-group">
              <h4 className="footer-title">Customer Care</h4>
              <ul>
                <li><Link to="/contact">Contact Us</Link></li>
                <li><Link to="/appointment">Book Appointment</Link></li>
                <li><Link to="/shipping">Shipping Policy</Link></li>
                <li><Link to="/returns">Returns & Exchange</Link></li>
                <li><Link to="/faq">FAQs</Link></li>
              </ul>
            </div>
          </FadeUp>

          <FadeUp delay={0.4}>
            <div className="footer-contact">
              <h4 className="footer-title">Visit Us</h4>
              <ul className="contact-info">
                <li>
                  <MapPin size={18} className="contact-icon" />
                  <span>PGJ Flagship Store, Luxury Avenue, New Delhi, India</span>
                </li>
                <li>
                  <Phone size={18} className="contact-icon" />
                  <span>+91 98765 43210</span>
                </li>
                <li>
                  <Mail size={18} className="contact-icon" />
                  <span>concierge@pgj.com</span>
                </li>
              </ul>
            </div>
          </FadeUp>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} House of PGJ. All rights reserved.</p>
          <div className="footer-bottom-links">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
