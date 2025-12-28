import React from 'react';
import { motion } from 'framer-motion';
import './AboutUsPage.css';

export const AboutUsPage = () => {
  const teamMembers = [
    { name: "Yash Tamsetwar", role: "Founder & Lead Developer", img: "👨‍💻" },
    { name: "Aditya Pethe", role: "Co-Founder & Backend Engineer", img: "👩‍🎨" },
    { name: "Sarthak Singh", role: "Tech lead & Blockchain Engineer", img: "🚀" }
  ];

  const values = [
    { title: "Decentralization", icon: "🔗", desc: "Removing intermediaries to give power back to the users." },
    { title: "Transparency", icon: "👁️", desc: "Every transaction is recorded on the blockchain for everyone to see." },
    { title: "Fairness", icon: "⚖️", desc: "0% commissions ensure freelancers keep 100% of their hard-earned money." }
  ];

  return (
    <div className="about-container">
      {/* Hero Section */}
      <motion.section 
        className="about-hero"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1>About <span className="highlight">Delance</span></h1>
        <p className="subtitle">We are building the future of work, where talent meets opportunity without borders or middlemen.</p>
      </motion.section>

      {/* Mission Section */}
      <section className="about-mission">
        <motion.div 
          className="mission-card"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2>Our Mission</h2>
          <p>
            To create a global, trustless marketplace that empowers individuals. We believe that talent is equally distributed, but opportunity is not. 
            Delance bridges that gap using the power of Web3.
          </p>
        </motion.div>
      </section>

      {/* Values Grid */}
      <section className="about-values">
        <h2>Our Core Values</h2>
        <div className="values-grid">
          {values.map((val, i) => (
            <motion.div 
              key={i} 
              className="value-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
            >
              <div className="value-icon">{val.icon}</div>
              <h3>{val.title}</h3>
              <p>{val.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Team Section */}
      <section className="about-team">
        <h2>Meet the Team</h2>
        <div className="team-grid">
          {teamMembers.map((member, i) => (
            <motion.div 
              key={i} 
              className="team-card"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
            >
              <div className="team-avatar">{member.img}</div>
              <h3>{member.name}</h3>
              <p>{member.role}</p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};