import React from 'react';
import { Link } from 'react-router-dom';
import { Twitter, Github, Linkedin, MessageCircle, ArrowRight, ExternalLink } from 'lucide-react';
import './Footer.css';
// Make sure to save your logo image in this path
import logoFull from "../assets/delance-logo-full.png";

const socialLinks = [
  { icon: <Twitter size={20} />, url: "https://twitter.com", label: "Twitter" },
  { icon: <Github size={20} />, url: "https://github.com", label: "GitHub" },
  { icon: <Linkedin size={20} />, url: "https://linkedin.com", label: "LinkedIn" },
  { icon: <MessageCircle size={20} />, url: "https://discord.com", label: "Discord" },
];

const footerLinks = {
  platform: [
    { label: "Find Work", path: "/" },
    { label: "Find Talent", path: "/find-talent" },
    { label: "Post a Job", path: "/post-job" },
    { label: "How It Works", path: "/guide" },
  ],
  company: [
    { label: "About Us", path: "/about" },
    { label: "Contact", path: "/contact" },
    { label: "Careers", path: "/careers" },
    { label: "Blog", path: "/blog" },
  ],
  legal: [
    { label: "Terms of Service", path: "/terms" },
    { label: "Privacy Policy", path: "/privacy" },
    { label: "Smart Contract Audits", path: "/audits" },
  ]
};

export const Footer = () => {
  return (
    <footer className="footer-wrapper">
      <div className="footer-container">
        
        {/* Top Section: Brand & Links Grid */}
        <div className="footer-top">
          
          {/* Column 1: Brand Identity */}
          <div className="footer-brand-col">
            <Link to="/" className="footer-logo-link">
              <img src={logoFull} alt="Delance Logo" className="footer-logo-img" />
            </Link>
            <p className="brand-desc">
              The world's first decentralized talent marketplace. Hire instantly, work securely, and keep 100% of your earnings. Built on Polygon.
            </p>
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <a key={index} href={social.url} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label={social.label}>
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation Columns */}
          <div className="footer-nav-grid">
             {/* Platform Links */}
            <div className="footer-nav-col">
              <h4>Platform</h4>
              <ul>
                {footerLinks.platform.map((link, i) => (
                  <li key={i}><Link to={link.path}>{link.label}</Link></li>
                ))}
              </ul>
            </div>

            {/* Company Links */}
            <div className="footer-nav-col">
              <h4>Company</h4>
              <ul>
                {footerLinks.company.map((link, i) => (
                  <li key={i}><Link to={link.path}>{link.label}</Link></li>
                ))}
              </ul>
            </div>

            {/* Newsletter / Dynamic Section */}
            <div className="footer-nav-col newsletter-col">
              <h4>Stay Updated</h4>
              <p>Join our newsletter for the latest Web3 jobs and platform updates.</p>
              <form className="footer-newsletter-form" onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="Enter email address" required />
                <button type="submit" aria-label="Subscribe">
                  <ArrowRight size={18} />
                </button>
              </form>
              <div className="status-indicator">
                <span className="status-dot live"></span>
                <span>System Status: <strong>Operational</strong></span>
              </div>
            </div>

          </div>
        </div>

        {/* Bottom Section: Copyright & Legal */}
        <div className="footer-bottom">
          <div className="copyright-text">
            © {new Date().getFullYear()} Delance DAO. All rights reserved.
          </div>
          <div className="legal-links">
            {footerLinks.legal.map((link, i) => (
              <Link key={i} to={link.path}>{link.label}</Link>
            ))}
            <a href="https://polygon.technology" target="_blank" rel="noreferrer" className="built-on-link">
              Built on Polygon <ExternalLink size={14} />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};