import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import api from '../api';
import './Marketplace.css';

const categories = ['Development', 'Design', 'Writing', 'Marketing', 'Video & Animation', 'AI Services', 'Audio', 'Business'];

const featuredTalent = [
  { id: 1, name: "Alex V.", role: "Smart Contract Auditor", score: "99/100", earned: "4500 POL", avatar: "👨‍💻" },
  { id: 2, name: "Sarah J.", role: "3D NFT Artist", score: "98/100", earned: "3200 POL", avatar: "🎨" },
  { id: 3, name: "Mike T.", role: "React Developer", score: "97/100", earned: "2800 POL", avatar: "🚀" }
];

export const Marketplace = () => {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const fadeInUp = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } } };
  const staggerContainer = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.15 } } };

  // Fetch Jobs on Mount
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true);
        const response = await api.get('/api/jobs/');
        setJobs(response.data);
        setFilteredJobs(response.data);
      } catch (error) { console.error("Failed to fetch jobs:", error); } finally { setLoading(false); }
    };
    fetchJobs();
  }, []);

  // Filter Jobs
  useEffect(() => {
    let result = jobs;
    if (activeCategory !== 'All') result = result.filter(job => job.category === activeCategory);
    if (searchTerm) result = result.filter(job => job.jobTitle.toLowerCase().includes(searchTerm.toLowerCase()) || job.description.toLowerCase().includes(searchTerm.toLowerCase()));
    setFilteredJobs(result);
  }, [activeCategory, searchTerm, jobs]);

  return (
    <div className="marketplace-wrapper">
      <section className="hero-section">
        <div className="hero-bg-overlay"></div>
        <div className="hero-grid">
          <motion.div className="hero-text" initial="hidden" animate="visible" variants={fadeInUp}>
            <div className="hero-badge">Web3 Freelancing Reimagined</div>
            <h1>The <span className="text-gradient">Zero-Fee</span> Workforce.</h1>
            <p className="hero-subtitle">Hire top talent or find work with 0% platform fees. Instant crypto payments. Immutable reputation. The future of freelancing is decentralized.</p>
            <div className="hero-actions">
              <Link to="/find-talent" className="cta-button primary-cta">Hire Talent</Link>
              <Link to="/signup" className="cta-button secondary-cta">Start Earning</Link>
            </div>
            <div className="trust-bar"><span>Trusted by next-gen builders:</span><div className="trust-logos"><span className="trust-logo">POLYGON</span><span className="trust-logo">AAVE</span><span className="trust-logo">CHAINLINK</span></div></div>
          </motion.div>
          <motion.div className="hero-visual" initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}>
            <div className="smart-contract-visual"><div className="contract-card glass-card"><div className="contract-icon-wrapper"><div className="contract-icon">🛡️</div></div><h3>Smart Contract Escrow</h3><div className="contract-steps"><div className="contract-step step-1"><span className="step-dot"></span> Funds Locked</div><div className="contract-line active"></div><div className="contract-step step-2"><span className="step-dot"></span> Work Submitted</div><div className="contract-line"></div><div className="contract-step step-3"><span className="step-dot"></span> Funds Released</div></div></div></div>
          </motion.div>
        </div>
      </section>
      
      <div className="stats-ticker"><div className="ticker-track"><div className="ticker-content"><div className="stat-item"><span className="stat-label">Total Value Locked (TVL):</span><span className="stat-value text-green">$54,000</span></div><div className="stat-separator">•</div><div className="stat-item"><span className="stat-label">Active Jobs:</span><span className="stat-value text-blue">{jobs.length > 0 ? jobs.length : 12}</span></div><div className="stat-separator">•</div><div className="stat-item"><span className="stat-label">Freelancers Online:</span><span className="stat-value text-blue">85</span></div><div className="stat-separator">•</div><div className="stat-item"><span className="stat-label">System Status:</span><span className="stat-value text-green">Operational 99.9%</span></div></div></div></div>
      
      <section className="section-container comparison-section">
        <motion.div className="section-header" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}><h2>Stop Paying the "Platform Tax"</h2><p>See why the world is moving to decentralized work.</p></motion.div>
        <motion.div className="comparison-table-wrapper glass-card" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
          <table className="comparison-table"><thead><tr><th>Feature</th><th>Traditional (Upwork/Fiverr)</th><th className="brand-col">Delance (You)</th><th>Difference</th></tr></thead><tbody><tr><td>Platform Fee</td><td className="negative">10% - 20%</td><td className="brand-col positive">0% - 2%</td><td className="positive">Save 20%</td></tr><tr><td>Payout Time</td><td className="negative">5 - 14 Days</td><td className="brand-col positive">Instant</td><td className="positive">Immediate Liquidity</td></tr><tr><td>Dispute Resolution</td><td className="negative">Biased / Slow</td><td className="brand-col positive">DAO / Arbiter</td><td className="positive">Fair & Transparent</td></tr><tr><td>Data Ownership</td><td className="negative">Platform Owned</td><td className="brand-col positive">User Owned</td><td className="positive">Immutable History</td></tr></tbody></table>
        </motion.div>
      </section>

      <section className="section-container search-section"><div className="search-box-wrapper glass-card"><h2>Find Talent Instantly</h2><div className="ai-search-bar"><span className="search-icon">✨</span><input type="text" placeholder="Describe your project (e.g. 'I need a Smart Contract Auditor for my NFT project')..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} /><button className="search-btn">AI Match</button></div><div className="popular-tags"><span>Popular:</span><button className="tag">Solidity</button><button className="tag">React</button><button className="tag">Rust</button><button className="tag">UI Design</button></div></div></section>

      <section className="section-container how-it-works-section">
        <motion.div className="section-header" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}><h2>How It Works</h2><p>Trustless coordination powered by code.</p></motion.div>
        <div className="steps-container">
          <motion.div className="step-card glass-card" whileHover={{ y: -10, borderColor: 'var(--accent)' }}><div className="step-number">01</div><h3>Connect & Post</h3><p>Login with MetaMask or Email. Post your job requirements for free. No credit card needed.</p></motion.div><div className="step-connector"></div>
          <motion.div className="step-card glass-card" whileHover={{ y: -10, borderColor: 'var(--accent)' }}><div className="step-number">02</div><h3>Lock Funds</h3><p>Accept a bid. Your crypto is locked safely in a smart contract escrow, not held by us.</p></motion.div><div className="step-connector"></div>
          <motion.div className="step-card glass-card" whileHover={{ y: -10, borderColor: 'var(--accent)' }}><div className="step-number">03</div><h3>Release & Pay</h3><p>Review and approve the work. The smart contract instantly transfers funds to the freelancer.</p></motion.div>
        </div>
      </section>

      {/* --- SPLIT SECTION (Properly Aligned) --- */}
      <section className="section-container split-section">
        {/* Left Side: DAO */}
        <div className="dao-box">
          <div className="dao-content">
            <span className="section-tag">Governance</span>
            <h2>Owned by You.<br/>Governed by Code.</h2>
            <p>Earn $DLC tokens for every job completed. Use them to vote on platform fees, features, and dispute resolution arbiters.</p>
            <button className="dao-btn">Join the DAO</button>
          </div>
        </div>
        
        {/* Right Side: Talent */}
        <div className="talent-box">
          <h3>Top Rated this Week</h3>
          <div className="talent-grid">
            {featuredTalent.map((talent) => (
              <motion.div key={talent.id} className="talent-card" whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.05)' }}>
                <div className="talent-avatar">{talent.avatar}</div>
                <div className="talent-info">
                  <h4>{talent.name}</h4>
                  <p className="talent-role">{talent.role}</p>
                  <div className="talent-stats">
                    <span className="score">⭐ {talent.score}</span>
                    <span className="earnings">{talent.earned}</span>
                  </div>
                </div>
                <button className="hire-btn-small">Hire</button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-container jobs-preview-section">
        <h2>Latest Opportunities</h2>
        <div className="category-filter"><button className={`cat-btn ${activeCategory === 'All' ? 'active' : ''}`} onClick={() => setActiveCategory('All')}>All</button>{categories.map((cat) => (<button key={cat} className={`cat-btn ${activeCategory === cat ? 'active' : ''}`} onClick={() => setActiveCategory(cat)}>{cat}</button>))}</div>
        {loading ? (<div className="loading-container"><div className="spinner"></div><p>Fetching jobs...</p></div>) : (<motion.div className="job-grid" variants={staggerContainer} initial="hidden" animate="visible">{filteredJobs.length === 0 ? (<div className="no-jobs"><h3>No jobs found</h3><p>Try adjusting your search or category filter.</p></div>) : (filteredJobs.map((job) => (<motion.div key={job.id} className="job-card glass-card" whileHover={{ y: -5, borderColor: 'var(--accent)' }}><div className="job-card-top"><span className="job-category-badge">{job.category || 'General'}</span><span className="job-budget">{job.budget} POL</span></div><h3>{job.jobTitle}</h3><p className="job-description">{job.description.substring(0, 100)}...</p><Link to={`/job/${job.id}`} className="view-btn">View & Bid</Link></motion.div>)))}</motion.div>)}
      </section>
    </div>
  );
};