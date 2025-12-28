import React, { useState } from 'react';
import { useAccount } from 'wagmi';
import { useNavigate } from 'react-router-dom';
import api from '../api';
import './PostJobPage.css';

const categories = [
  'Development', 'Design', 'Writing', 'Marketing', 
  'Video & Animation', 'AI Services', 'Audio', 'Business'
];

export const PostJobPage = () => {
  const [jobTitle, setJobTitle] = useState('');
  const [description, setDescription] = useState('');
  const [budget, setBudget] = useState('');
  const [category, setCategory] = useState(categories[0]);
  const [error, setError] = useState('');
  const { address, isConnected } = useAccount();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isConnected) return setError('Please connect your wallet first.');
    if (!jobTitle || !description || !budget || !category) {
      return setError('Please fill out all fields.');
    }
    
    try {
      // Step 1: Post Job to Backend (Off-chain)
      const jobData = {
        clientWallet: address,
        jobTitle,
        description,
        budget: parseFloat(budget),
        category,
      };

      const response = await api.post('/api/jobs/', jobData);
      
      alert('Job posted successfully! Freelancers can now bid.');
      navigate(`/job/${response.data.id}`); // Go to the new job's page

    } catch (err) {
      console.error(err);
      setError('Failed to post job. Please try again.');
    }
  };

  return (
    <div className="post-job-container">
      <h3>Post a New Job</h3>
      <p>Post your job off-chain. You will fund the escrow contract *after* you select a freelancer's bid.</p>
      
      <form onSubmit={handleSubmit} className="post-job-form">
        <label htmlFor="jobTitle">Job Title</label>
        <input 
          id="jobTitle" type="text" value={jobTitle} 
          onChange={(e) => setJobTitle(e.target.value)} 
          placeholder="e.g., 'Need a Logo for my Web3 Project'"
          required 
        />
        
        <label htmlFor="category">Category</label>
        <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map(cat => (<option key={cat} value={cat}>{cat}</option>))}
        </select>

        <label htmlFor="description">Description</label>
        <textarea 
          id="description" value={description} 
          onChange={(e) => setDescription(e.target.value)} 
          placeholder="Describe your project in detail..."
          required 
        />
        
        <label htmlFor="budget">Budget (in POL)</label>
        <input 
          id="budget" type="number" step="0.01" min="0" value={budget} 
          onChange={(e) => setBudget(e.target.value)} 
          placeholder="e.g., 50"
          required 
        />
        
        {error && <p className="form-error">{error}</p>}

        <button type="submit" className="post-job-button">
          Post Job (Off-Chain)
        </button>
      </form>
    </div>
  );
};