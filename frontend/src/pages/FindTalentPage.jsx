import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Star, Wallet, ShieldCheck, Filter } from 'lucide-react';
import './FindTalentPage.css';

const MOCK_FREELANCERS = [
  {
    id: 1,
    name: "Alex Vonder",
    wallet: "0x71C...9A21",
    role: "Smart Contract Auditor",
    rating: 4.9,
    reviews: 124,
    rate: "50 POL/hr",
    skills: ["Solidity", "Security", "Auditing"],
    verified: true,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex"
  },
  {
    id: 2,
    name: "Sarah Jenkins",
    wallet: "0x3A2...B119",
    role: "Full Stack Web3 Dev",
    rating: 5.0,
    reviews: 42,
    rate: "40 POL/hr",
    skills: ["React", "Node.js", "Ethers.js"],
    verified: true,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"
  },
  {
    id: 3,
    name: "Michael Chen",
    wallet: "0x99C...12D4",
    role: "NFT Artist & 3D Modeler",
    rating: 4.7,
    reviews: 89,
    rate: "35 POL/hr",
    skills: ["Blender", "Maya", "NFT Metadata"],
    verified: false,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Mike"
  },
  {
    id: 4,
    name: "Jessica Lee",
    wallet: "0x55F...88A2",
    role: "DeFi UI/UX Designer",
    rating: 4.8,
    reviews: 56,
    rate: "45 POL/hr",
    skills: ["Figma", "DeFi", "Prototyping"],
    verified: true,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jess"
  },
  {
    id: 5,
    name: "David Kim",
    wallet: "0x22D...99C3",
    role: "Blockchain Core Dev",
    rating: 4.9,
    reviews: 210,
    rate: "80 POL/hr",
    skills: ["Rust", "Go", "Substrate"],
    verified: true,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David"
  },
  {
    id: 6,
    name: "Elena Rodriguez",
    wallet: "0x11A...44B5",
    role: "Technical Writer",
    rating: 4.6,
    reviews: 34,
    rate: "30 POL/hr",
    skills: ["Whitepapers", "Docs", "Content"],
    verified: false,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Elena"
  }
];

const categories = ["All", "Development", "Design", "Marketing", "Writing", "Legal"];

export const FindTalentPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredFreelancers = MOCK_FREELANCERS.filter(freelancer => {
    const matchesSearch = freelancer.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          freelancer.role.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          freelancer.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()));
    
    // Simple category logic (can be expanded later)
    const matchesCategory = activeCategory === "All" ? true : true; 

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="talent-page-wrapper">
      <div className="talent-header">
        <motion.div 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }}
          className="header-content"
        >
          <h1>Hire the World's Best <span className="text-gradient">Web3 Talent</span></h1>
          <p>Verified professionals. Transparent history. Zero platform fees.</p>
        </motion.div>

        <div className="talent-search-bar">
          <Search className="search-icon" size={20} />
          <input 
            type="text" 
            placeholder="Search by name, skill, or wallet address..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button className="filter-btn">
            <Filter size={18} /> Filters
          </button>
        </div>

        <div className="talent-categories">
          {categories.map((cat) => (
            <button 
              key={cat} 
              className={`category-pill ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="talent-grid-container">
        {filteredFreelancers.map((freelancer) => (
          <motion.div 
            key={freelancer.id}
            className="talent-card"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -5, boxShadow: "0 20px 40px -10px rgba(0,0,0,0.1)" }}
            transition={{ duration: 0.3 }}
          >
            <div className="card-header">
              <div className="avatar-wrapper">
                <img src={freelancer.avatar} alt={freelancer.name} className="avatar-img" />
                {freelancer.verified && <div className="verified-badge" title="Identity Verified"><ShieldCheck size={12} /></div>}
              </div>
              <div className="rating-box">
                <Star size={14} fill="#FBBF24" color="#FBBF24" />
                <span className="rating-num">{freelancer.rating}</span>
                <span className="review-count">({freelancer.reviews})</span>
              </div>
            </div>

            <div className="card-body">
              <div className="identity-section">
                <h3>{freelancer.name}</h3>
                <div className="wallet-badge">
                  <Wallet size={12} />
                  {freelancer.wallet}
                </div>
              </div>
              <p className="role-text">{freelancer.role}</p>

              <div className="skills-row">
                {freelancer.skills.map((skill, index) => (
                  <span key={index} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>

            <div className="card-footer">
              <div className="rate-info">
                <span className="rate-label">Hourly Rate</span>
                <span className="rate-value">{freelancer.rate}</span>
              </div>
              <button className="hire-btn">Hire Now</button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};