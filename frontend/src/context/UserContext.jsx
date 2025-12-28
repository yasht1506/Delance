import React, { createContext, useState, useContext, useCallback } from 'react';
import api from '../api'; // Your API helper

// 1. Create the Context
const UserContext = createContext(null);

// 2. Create the Provider Component
export const UserProvider = ({ children }) => {
  const [profile, setProfile] = useState(null); // Holds the user's profile data
  const [isLoading, setIsLoading] = useState(true); // Tracks loading state

  // Function to check the backend for a profile
  const checkProfile = useCallback(async (walletAddress) => {
    if (!walletAddress) {
      setProfile(null);
      setIsLoading(false);
      return;
    }
    
    try {
      setIsLoading(true);
      // Call the new GET endpoint
      const response = await api.get(`/api/users/${walletAddress}`);
      setProfile(response.data); // User exists, save their profile
    } catch (error) {
      if (error.response && error.response.status === 404) {
        setProfile(null); // User is new (404 Not Found)
      } else {
        console.error("Failed to fetch profile:", error);
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  const value = { profile, setProfile, isLoading, checkProfile };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider> 
  );
};

// 3. Create a custom hook for easy access
export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};