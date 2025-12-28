// frontend/src/components/FreelancerCard.jsx
import React from 'react';
import './FreelancerCard.css'; // Create this file

export const FreelancerCard = ({ user }) => {
  // Create a simple profile avatar from the wallet address
  const avatarUrl = `https://api.dicebear.com/7.x/identicon/svg?seed=${user.walletAddress}`;
  const shortAddress = `${user.walletAddress.substring(0, 6)}...${user.walletAddress.substring(user.walletAddress.length - 4)}`;

  return (
    <div className="freelancer-card">
      <img src={avatarUrl} alt="Freelancer Avatar" className="card-avatar" />
      <h3 className="card-name">{user.username || 'Anonymous User'}</h3>
      <p className="card-address">{shortAddress}</p>
      <p className="card-bio">{user.bio || 'No bio provided.'}</p>
      
      <div className="card-skills">
        {(user.skills && user.skills.length > 0) ? (
          user.skills.map((skill, index) => (
            <span key={index} className="skill-tag">{skill}</span>
          ))
        ) : (
          <span className="skill-tag-none">No skills listed</span>
        )}
      </div>

      <button className="card-button">View Profile</button>
    </div>
  );
};