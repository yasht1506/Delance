import React, { useEffect, useState } from 'react';
import { useAccount, useDisconnect } from 'wagmi';
import { ConnectKitButton } from 'connectkit';
import { useNavigate, Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import api from '../api';
import './SignupPage.css'; // Reuse styles

export const LoginPage = () => {
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();
  const { setProfile } = useUser();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  useEffect(() => {
    const handleLogin = async () => {
      if (isConnected && address) {
        try {
          // 1. Try to fetch the user from the database
          const response = await api.get(`/api/users/${address}`);
          
          // 2. If successful, save profile and go Home
          setProfile(response.data);
          navigate('/'); 
          
        } catch (err) {
          // 3. If 404 (Not Found), Block Access!
          console.error("Login failed:", err);
          setError("Account not found! You must Sign Up first.");
          
          // Force disconnect so they aren't "logged in" with just a wallet
          disconnect(); 
        }
      }
    };

    handleLogin();
  }, [isConnected, address, navigate, setProfile, disconnect]);

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Login to Delance</h2>
        <p>Connect your wallet to access your account.</p>
        
        {error && (
          <div style={{
            backgroundColor: '#fee2e2', 
            color: '#dc2626', 
            padding: '10px', 
            borderRadius: '8px', 
            marginBottom: '1rem',
            fontWeight: 'bold'
          }}>
            {error}
          </div>
        )}

        <div className="wallet-section centered">
          <ConnectKitButton />
        </div>
        
        <p className="switch-auth">
          Don't have an account? <Link to="/signup">Sign Up Here</Link>
        </p>
      </div>
    </div>
  );
};