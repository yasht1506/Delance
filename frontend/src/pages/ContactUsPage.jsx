import React from 'react';
import { motion } from 'framer-motion';
import './ContactUsPage.css';

export const ContactUsPage = () => {
  return (
    <div className="contact-container">
      <div className="contact-grid">
        
        {/* Contact Info (Left) */}
        <motion.div 
          className="contact-info"
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
        >
          <h1>Get in Touch</h1>
          <p>Have questions about decentralized freelancing? We're here to help.</p>
          
          <div className="contact-details">
            <div className="detail-item">
              <span className="icon">📧</span>
              <div>
                <h3>Email</h3>
                <p>support@delance.com</p>
              </div>
            </div>
            <div className="detail-item">
              <span className="icon">🐦</span>
              <div>
                <h3>Twitter / X</h3>
                <p>@DelanceApp</p>
              </div>
            </div>
            <div className="detail-item">
              <span className="icon">💬</span>
              <div>
                <h3>Discord</h3>
                <p>Join our Server</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Form (Right) */}
        <motion.div 
          className="contact-form-wrapper"
          initial={{ x: 50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <form className="contact-form">
            <div className="form-group">
              <label>Name</label>
              <input type="text" placeholder="Your Name" />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="you@example.com" />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea placeholder="How can we help you?" rows="5"></textarea>
            </div>
            <button type="submit" className="submit-btn">Send Message</button>
          </form>
        </motion.div>

      </div>
    </div>
  );
};