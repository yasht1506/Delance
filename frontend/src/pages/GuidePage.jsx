import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom'; // <--- IMPORT ADDED
import { Wallet, UserPlus, Search, ShieldCheck, Banknote } from 'lucide-react';
import './GuidePage.css';

const steps = [
  {
    id: 1,
    title: "Connect Your Wallet",
    description: "Click the 'Connect Wallet' button in the top right. You'll need MetaMask installed. This acts as your secure login and bank account.",
    icon: <Wallet size={28} />,
  },
  {
    id: 2,
    title: "Create Your Profile",
    description: "If you're new, you'll be redirected to sign up. Choose whether you want to hire (Client) or work (Freelancer) and fill in your details.",
    icon: <UserPlus size={28} />,
  },
  {
    id: 3,
    title: "Post or Find Jobs",
    description: "Clients can post jobs for free. Freelancers can browse the marketplace and submit bids with their proposals.",
    icon: <Search size={28} />,
  },
  {
    id: 4,
    title: "Secure Escrow Payment",
    description: "When a client accepts a bid, they fund the smart contract. The money is safely locked on the blockchain until the work is done.",
    icon: <ShieldCheck size={28} />,
  },
  {
    id: 5,
    title: "Work & Get Paid",
    description: "Freelancers submit their work. Once the client approves, the smart contract instantly releases the funds to the freelancer's wallet.",
    icon: <Banknote size={28} />,
  }
];

export const GuidePage = () => {
  return (
    <div className="guide-wrapper">
      <div className="guide-header">
        <motion.div 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.6 }}
        >
          <span className="guide-badge">How It Works</span>
          <h1>Your Journey to <span className="text-gradient">Decentralized Work</span></h1>
          <p>Master the platform in 5 simple steps. No banks, no paperwork, just code.</p>
        </motion.div>
      </div>

      <div className="roadmap-container">
        {/* The Central Line */}
        <div className="roadmap-line"></div>

        {steps.map((step, index) => (
          <motion.div 
            key={step.id} 
            className={`roadmap-item ${index % 2 === 0 ? 'left' : 'right'}`}
            initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {/* The Dot on the line */}
            <div className="roadmap-dot">
              <div className="dot-inner"></div>
            </div>

            {/* The Content Card */}
            <div className="roadmap-content glass-card">
              <div className="step-number">0{step.id}</div>
              <div className="icon-box">
                {step.icon}
              </div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
      
      {/* Bottom CTA - UPDATED TO LINK */}
      <motion.div 
        className="guide-cta"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <h2>Ready to start?</h2>
        {/* Changed from <button> to <Link> */}
        <Link to="/signup" className="cta-button primary-cta">
          Connect Wallet Now
        </Link>
      </motion.div>
    </div>
  );
};