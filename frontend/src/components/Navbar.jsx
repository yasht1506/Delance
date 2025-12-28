import React, { useEffect, useState } from 'react';
import { ConnectKitButton } from 'connectkit';
import { Link, useLocation } from 'react-router-dom';
import { useAccount } from 'wagmi';
import { useUser } from '../context/UserContext';
// import { useTheme } from '../context/ThemeContext'; 
import { motion } from 'framer-motion';
import './Navbar.css';

export const Navbar = () => {
  const { address, isConnected } = useAccount();
  const { profile, checkProfile } = useUser();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isConnected && address) {
      checkProfile(address);
    }
  }, [isConnected, address, checkProfile]);

  return (
    <motion.nav 
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="navbar-container">
        
        {/* Left: Logo */}
        <Link to="/" className="navbar-logo">Delance<span className="dot">.</span></Link>
        
        {/* Center: Navigation Links */}
        <div className="navbar-center">
          <div className="navbar-links">
            <NavLink to="/" current={location.pathname}>Home</NavLink>
            <NavLink to="/guide" current={location.pathname}>Guide</NavLink>
            <NavLink to="/about" current={location.pathname}>About</NavLink>
            <NavLink to="/contact" current={location.pathname}>Contact</NavLink>
          </div>
        </div>

        {/* Right: Actions (Post Job + Login/Signup/Profile) */}
        <div className="navbar-actions">
          <Link to="/post-job" className="nav-link post-job-link">Post a Job</Link>
          
          <div className="navbar-connect">
            <ConnectKitButton.Custom>
              {({ isConnected, show, truncatedAddress }) => {
                if (!isConnected) {
                  return (
                    <div className="auth-buttons">
                      <Link to="/login" className="nav-link login-btn">Log In</Link>
                      <Link to="/signup" className="signup-btn">Sign Up</Link>
                    </div>
                  );
                }
                return (
                  <button onClick={show} className="address-btn">
                    <span className="status-dot"></span>
                    {profile ? profile.username : truncatedAddress}
                  </button>
                );
              }}
            </ConnectKitButton.Custom>
          </div>
        </div>
      </div>
    </motion.nav>
  );
};

const NavLink = ({ to, children, current }) => (
  <Link to={to} className={`nav-link ${current === to ? 'active' : ''}`}>
    {children}
    {current === to && <motion.div layoutId="underline" className="underline" />}
  </Link>
);