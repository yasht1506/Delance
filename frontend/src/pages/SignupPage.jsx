import React, { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { ConnectKitButton } from 'connectkit';
import { useNavigate, Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import api from '../api';
import './SignupPage.css';

export const SignupPage = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'FREELANCER'
  });
  const [error, setError] = useState('');
  
  const { address, isConnected } = useAccount();
  const { setProfile } = useUser();
  const navigate = useNavigate();

  // Only submit when wallet is connected AND user explicitly filled the form
  useEffect(() => {
    const registerUser = async () => {
      // Only proceed if connected AND name is filled (to prevent accidental auto-signup)
      if (isConnected && address && formData.username) {
        try {
          const response = await api.post('/api/users/', {
            walletAddress: address,
            ...formData
          });
          setProfile(response.data);
          alert("Account Created Successfully!");
          navigate('/'); 
        } catch (err) {
          console.error(err);
          setError("Registration failed. Wallet might already be registered.");
        }
      }
    };
    registerUser();
  }, [isConnected, address, formData, navigate, setProfile]);

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Create Account</h2>
        <p>Fill details & Connect Wallet to Signup</p>

        {error && <p className="form-error">{error}</p>}

        <div className="auth-form">
          <input 
            type="text" placeholder="Full Name" 
            onChange={(e) => setFormData({...formData, username: e.target.value})}
          />
          <input 
            type="email" placeholder="Email Address" 
            onChange={(e) => setFormData({...formData, email: e.target.value})}
          />
          <input 
            type="password" placeholder="Password" 
            onChange={(e) => setFormData({...formData, password: e.target.value})}
          />
          
          <div className="role-selection">
            <label>
              <input type="radio" name="role" value="FREELANCER" defaultChecked 
                     onChange={() => setFormData({...formData, role: 'FREELANCER'})}/>
              Freelancer
            </label>
            <label>
              <input type="radio" name="role" value="CLIENT" 
                     onChange={() => setFormData({...formData, role: 'CLIENT'})}/>
              Client
            </label>
          </div>

          <div className="wallet-section">
            <p>Step 2: Connect Wallet to Finish</p>
            <ConnectKitButton />
          </div>
          
          <p className="switch-auth">
            Already have an account? <Link to="/login">Log In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};