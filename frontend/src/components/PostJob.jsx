import React, { useState } from 'react';
import './PostJobPage.css'; // We will create this

export const PostJobPage = () => {
  const [jobTitle, setJobTitle] = useState('');
  const [description, setDescription] = useState('');
  const [budget, setBudget] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Next step: We will connect this form to deploy the smart contract!");
  };

  return (
    <div className="post-job-container">
      <h3>Post a New Job</h3>
      <p>Funding will be required upon posting to secure your job in escrow.</p>
      <form onSubmit={handleSubmit} className="post-job-form">
        <label>Job Title</label>
        <input 
          type="text" 
          value={jobTitle} 
          onChange={(e) => setJobTitle(e.g...value)} 
          required 
        />
        
        <label>Description</label>
        <textarea 
          value={description} 
          onChange={(e) => setDescription(e.target.value)} 
          required 
        />
        
        <label>Budget (in POL)</label>
        <input 
          type="number" 
          step="0.01" 
          min="0" 
          value={budget} 
          onChange={(e) => setBudget(e.target.value)} 
          required 
        />
        
        <button type="submit" className="post-job-button">
          Fund & Post Job
        </button>
      </form>
    </div>
  );
};