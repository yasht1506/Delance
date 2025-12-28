import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAccount, useWriteContract, useReadContract, useDeployContract, usePublicClient } from 'wagmi';
import { parseEther } from 'viem';
import api from '../api';
import ABI from '../abi.json';
import BYTECODE from '../bytecode.json';
import { AppContext } from '../main.jsx';
import './JobPage.css';

// --- Bid Modal Component (No Changes) ---
const BidModal = ({ job, onClose, onBidSubmitted }) => {
  const [bidAmount, setBidAmount] = useState(job.budget);
  const [proposalText, setProposalText] = useState('');
  const { address } = useAccount();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const bidData = {
        jobId: job.id,
        freelancerWallet: address,
        bidAmount: parseFloat(bidAmount),
        proposalText,
      };
      await api.post('/api/bids/', bidData);
      alert('Bid submitted successfully!');
      onBidSubmitted();
      onClose();
    } catch (err) {
      console.error(err);
      alert('Failed to submit bid.');
    }
  };

  return (
    <div className="modal-backdrop">
      <div className="modal-content">
        <h2>Submit Your Bid for "{job.jobTitle}"</h2>
        <form onSubmit={handleSubmit}>
          <label>Your Bid (POL)</label>
          <input type="number" value={bidAmount} onChange={(e) => setBidAmount(e.target.value)} />
          <label>Your Proposal</label>
          <textarea value={proposalText} onChange={(e) => setProposalText(e.target.value)} placeholder="Explain why you are the best fit..."></textarea>
          <div className="modal-actions">
            <button type="button" onClick={onClose} className="btn-secondary">Cancel</button>
            <button type="submit" className="btn-primary">Submit Bid</button>
          </div>
        </form>
      </div>
    </div>
  );
};

// --- Job Page Component ---
export const JobPage = () => {
  const { jobId } = useParams();
  const navigate = useNavigate(); // For redirect after delete
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [showBidModal, setShowBidModal] = useState(false);
  
  const { address, isConnected } = useAccount();
  const { writeContractAsync } = useWriteContract();
  const { deployContractAsync } = useDeployContract();
  const publicClient = usePublicClient();
  
  const { ARBITER_ADDRESS } = useContext(AppContext);

  // Fetch Job Details
  const fetchJobDetails = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/api/jobs/${jobId}`);
      setJob(response.data);
    } catch (error) {
      console.error("Failed to fetch job:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJobDetails();
  }, [jobId]);

  // Read Contract State
  const { data: contractStateNum, refetch: refetchState } = useReadContract({
    address: job?.escrowContractAddress,
    abi: ABI,
    functionName: 'currentState',
    query: { enabled: !!job?.escrowContractAddress }
  });
  const STATES = ['FUNDED', 'COMPLETED', 'RELEASED', 'DISPUTED'];
  const contractState = STATES[contractStateNum];

  // --- Contract Actions ---
  const handleSubmitWork = async () => {
    try {
      setProcessing(true);
      await writeContractAsync({
        address: job.escrowContractAddress,
        abi: ABI,
        functionName: 'submitWork',
      });
      alert("Work submitted!");
      refetchState();
    } catch (err) {
      console.error(err);
      alert("Failed to submit work.");
    } finally {
      setProcessing(false);
    }
  };

  const handleReleaseFunds = async () => {
     try {
       setProcessing(true);
       await writeContractAsync({
         address: job.escrowContractAddress,
         abi: ABI,
         functionName: 'releaseFunds',
       });
       alert("Funds released! Job complete.");
       refetchState();
     } catch (err) {
       console.error(err);
       alert("Failed to release funds.");
     } finally {
       setProcessing(false);
     }
   };

  // --- Accept Bid ---
  const handleAcceptBid = async (bid) => {
    if (!isConnected) return alert("Please connect wallet.");
    try {
      setProcessing(true);
      alert("Please approve the transaction in MetaMask to deploy and fund the escrow contract.");
      
      const hash = await deployContractAsync({
        abi: ABI,
        bytecode: BYTECODE.bytecode,
        args: [bid.freelancerWallet, ARBITER_ADDRESS],
        value: parseEther(bid.bidAmount.toString()), 
      });
      
      alert("Transaction sent! Waiting for deployment confirmation... (do not close)");
      
      const receipt = await publicClient.waitForTransactionReceipt({ hash });
      const newContractAddress = receipt.contractAddress;
      
      console.log("Deployed at:", newContractAddress);

      await api.post('/api/jobs/accept-bid/', {
        bidId: bid.id,
        contractAddress: newContractAddress
      });
      
      alert("Job accepted & contract deployed successfully!");
      fetchJobDetails();
      
    } catch (err) {
      console.error(err);
      alert("Failed to accept bid. Check console.");
    } finally {
      setProcessing(false);
    }
  };

  // --- NEW: DELETE JOB LOGIC ---
  const handleDeleteJob = async () => {
    if(!window.confirm("Are you sure you want to delete this job? This action cannot be undone.")) {
        return;
    }

    try {
        setProcessing(true);
        await api.delete(`/api/jobs/${jobId}`);
        alert("Job deleted successfully.");
        navigate('/'); // Redirect to home/marketplace
    } catch (err) {
        console.error("Delete failed:", err);
        alert("Failed to delete job.");
    } finally {
        setProcessing(false);
    }
  };


  if (loading) return <div className="loading">Loading job details...</div>;
  if (!job) return <div className="error">Job not found.</div>;

  const isClient = address === job.clientWallet;
  
  return (
    <div className="job-page-container">
      {showBidModal && <BidModal job={job} onClose={() => setShowBidModal(false)} onBidSubmitted={fetchJobDetails} />}
      
      <div className="job-header-row" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <h2>{job.jobTitle}</h2>

        {/* --- DELETE BUTTON (Only Client can see, only if OPEN) --- */}
        {isClient && job.status === 'OPEN' && (
            <button 
                onClick={handleDeleteJob} 
                disabled={processing}
                style={{
                    backgroundColor: '#ef4444', 
                    color: 'white', 
                    border: 'none', 
                    padding: '10px 15px', 
                    borderRadius: '6px', 
                    cursor: 'pointer',
                    fontWeight: 'bold'
                }}
            >
                {processing ? "Deleting..." : "Delete Job"}
            </button>
        )}
      </div>
      
      <div className="job-details-grid">
        <div className="job-details-main">
          <h3>Job Description</h3>
          <p>{job.description}</p>
        </div>
        
        <div className="job-details-sidebar">
          <div className="sidebar-widget">
            <h4>Client's Budget</h4>
            <p className="job-budget-lg">{job.budget} POL</p>
          </div>
          <div className="sidebar-widget">
            <h4>Status</h4>
            <p className="status-badge">{job.status}</p>
          </div>
          
          {job.escrowContractAddress && (
             <div className="sidebar-widget">
                <h4>Contract</h4>
                <p className="wallet-address">{job.escrowContractAddress}</p>
             </div>
          )}

          {/* Action Button */}
          {job.status === 'OPEN' && !isClient && (
            <button className="action-button-freelancer" onClick={() => setShowBidModal(true)}>
              Submit a Bid
            </button>
          )}
          
          {job.status === 'IN_PROGRESS' && isClient && (
            <button className="action-button-client" onClick={handleReleaseFunds}>
              Release Funds
            </button>
          )}
          
          {contractState === 'FUNDED' && address === job.freelancerWallet && (
             <button className="action-button-freelancer" onClick={handleSubmitWork} disabled={processing}>
                 {processing ? "Processing..." : "Submit Work"}
             </button>
          )}
        </div>
      </div>
      
      <div className="bid-list-section">
        <h3>Bids Received ({job.bids.length})</h3>
        {job.bids.length === 0 ? (
          <p>No bids submitted yet.</p>
        ) : (
          <div className="bid-list">
            {job.bids.map(bid => (
              <div key={bid.id} className="bid-card">
                <div className="bid-header">
                  <strong>{bid.freelancerUsername || bid.freelancerWallet.slice(0,6)+'...'}</strong>
                  <span className="bid-amount">{bid.bidAmount} POL</span>
                </div>
                <p className="bid-proposal">{bid.proposalText}</p>
                {/* Client's "Accept" button */}
                {isClient && job.status === 'OPEN' && (
                  <button 
                    className="btn-primary" 
                    onClick={() => handleAcceptBid(bid)}
                    disabled={processing}
                  >
                    {processing ? "Deploying..." : "Accept & Fund"}
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};