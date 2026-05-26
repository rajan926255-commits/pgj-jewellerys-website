import React from 'react';
import { ShieldCheck, Award, RefreshCcw, MapPin } from 'lucide-react';
import './TrustStrip.css';
import FadeUp from '../FadeUp';

const TrustStrip = () => {
  const trustItems = [
    { icon: <ShieldCheck size={28} />, title: "100% Certified", subtitle: "Authentic Jewellery" },
    { icon: <Award size={28} />, title: "Hallmarked Gold", subtitle: "BIS Assured" },
    { icon: <RefreshCcw size={28} />, title: "Easy Exchange", subtitle: "Lifetime Value" },
    { icon: <MapPin size={28} />, title: "Store Visit", subtitle: "Book Appointment" }
  ];

  return (
    <div className="trust-strip-container">
      <div className="container">
        <div className="trust-grid">
          {trustItems.map((item, index) => (
            <FadeUp key={index} delay={index * 0.1}>
              <div className="trust-item">
                <div className="trust-icon">{item.icon}</div>
                <div className="trust-content">
                  <h4>{item.title}</h4>
                  <p>{item.subtitle}</p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrustStrip;
