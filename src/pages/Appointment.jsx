import React, { useState } from 'react';
import './Pages.css';

const Appointment = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="page-container">
      <div className="container animate-fade-up">
        <div className="appointment-content">
          <h1 className="page-title">Book a Viewing</h1>
          <p className="page-subtitle">Experience our collections in person with a dedicated jewellery consultant.</p>
        </div>

        {submitted ? (
          <div className="appointment-form text-center">
            <h2 className="font-cinzel text-gold" style={{ marginBottom: '1rem' }}>Request Received</h2>
            <p>Thank you. A consultant will contact you shortly to confirm your appointment details.</p>
          </div>
        ) : (
          <form className="appointment-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input type="text" className="form-control" required placeholder="Enter your full name" />
            </div>
            
            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input type="email" className="form-control" required placeholder="your@email.com" />
            </div>
            
            <div className="form-group">
              <label className="form-label">Phone Number</label>
              <input type="tel" className="form-control" required placeholder="+91 98765 43210" />
            </div>
            
            <div className="form-group">
              <label className="form-label">Collection of Interest</label>
              <select className="form-control">
                <option>Bridal Collection</option>
                <option>High Jewellery</option>
                <option>Diamond Necklaces</option>
                <option>Gold Rings</option>
                <option>General Browsing</option>
              </select>
            </div>
            
            <div className="form-group">
              <label className="form-label">Preferred Date</label>
              <input type="date" className="form-control" required />
            </div>
            
            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
              Request Appointment
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Appointment;
