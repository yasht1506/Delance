import React, { useState } from 'react';
import { useAccount } from 'wagmi';
import { useNavigate, Navigate } from 'react-router-dom';
import { useUser } from '../context/UserContext'; // Import the hook
import api from '../api';
import './CreateProfilePage.css'; // We will create this

export const CreateProfilePage = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('FREELANCER'); // Default role
  const [error, setError] = useState('');
  
  const { address, isConnected } = useAccount();
  const { setProfile } = useUser(); // Get the setProfile function from context
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !email || !role) {
      setError('Please fill out all fields.');
      return;
    }
    
    try {
      // Call the updated POST /api/users/ endpoint
      const response = await api.post('/api/users/', {
        walletAddress: address,
        username,
        email,
        role
      });
      
      // Save the new profile to our global state
      setProfile(response.data);
      
      // Send them to the homepage
      navigate('/'); 
      
    } catch (err) {
      console.error(err);
      setError('Failed to create profile. Please try again.');
    }
  };

  // If wallet disconnects, send them to the homepage
  if (!isConnected) {
    return <Navigate to="/" />;
  }

  return (
    <div className="create-profile-container">
      <div className="profile-form-box">
        <h2>Welcome! Create Your Profile</h2>
        <p>Your wallet is connected. Let's get you set up.</p>
        
        <form onSubmit={handleSubmit} className="profile-form">
          <label htmlFor="name">Your Name</label>
          <input
            id="name"
            type="text"
            placeholder="e.g., John Doe"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          
          <label htmlFor="email">Your E-mail (for notifications)</label>
          <input
            id="email"
            type="email"
            placeholder="e.g., john.doe@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          
          <label>How will you use Delance?</label>
          <div className="role-selector">
            <label className={`role-option ${role === 'FREELANCER' ? 'selected' : ''}`}>
              <input 
                type="radio" 
                name="role" 
                value="FREELANCER" 
                checked={role === 'FREELANCER'} 
                onChange={() => setRole('FREELANCER')}
              />
              As a Freelancer (I want to work)
            </label>
            <label className={`role-option ${role === 'CLIENT' ? 'selected' : ''}`}>
              <input 
                type="radio" 
                name="role" 
                value="CLIENT" 
                checked={role === 'CLIENT'} 
                onChange={() => setRole('CLIENT')}
              />
              As a Client (I want to hire)
            </label>
          </div>
          
          {error && <p className="form-error">{error}</p>}
          
          <button type="submit" className="profile-submit-btn">
            Create Profile
          </button>
        </form>
      </div>
    </div>
  );
};