import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../api';

const JobContext = createContext();

export const useJobs = () => useContext(JobContext);

export const JobProvider = ({ children }) => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);

  // Function to fetch all jobs from the backend
  const fetchJobs = async () => {
    try {
      setLoading(true);
      const response = await api.get('/api/jobs/');
      // Ensure the newest jobs are first
      const sortedJobs = response.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      setJobs(sortedJobs);
    } catch (error) {
      console.error("Failed to fetch jobs:", error);
      // Optional: Set mock data if API fails for testing
      // setJobs([ ...mock data here... ]);
    } finally {
      setLoading(false);
    }
  };

  // Fetch jobs on initial load
  useEffect(() => {
    fetchJobs();
  }, []);

  // Function to add a new job (optimistic update + refetch)
  const addJob = async (newJobData) => {
    try {
      // 1. Optimistic UI update: Add to list immediately for speed
      // Create a temp ID based on timestamp
      const tempJob = { ...newJobData, id: Date.now(), createdAt: new Date().toISOString() };
      setJobs(prevJobs => [tempJob, ...prevJobs]);

      // 2. Send to backend
      await api.post('/api/jobs/', newJobData);

      // 3. Re-fetch from backend to get the real data (real ID, etc.) and ensure sync
      await fetchJobs();
      return true;
    } catch (error) {
      console.error("Failed to post job:", error);
      // If backend fails, revert the optimistic update
      fetchJobs(); 
      return false;
    }
  };

  const value = {
    jobs,
    loading,
    fetchJobs, // Expose fetchJobs so it can be called manually if needed
    addJob
  };

  return (
    <JobContext.Provider value={value}>
      {children}
    </JobContext.Provider>
  );
};