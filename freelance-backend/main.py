from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from web3 import Web3
from pydantic import BaseModel
from dotenv import load_dotenv
import os
import json

import models
from models import SessionLocal, Job, User, Bid

# --- 1. SETUP ---
load_dotenv()
app = FastAPI()

# Frontend (Vite) runs on 5173
origins = [
    "http://localhost:5173",
    "http://localhost:3000",
]
app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- Load Contract & Web3 ---
try:
    with open('abi.json') as f:
        abi = json.load(f)
    with open('bytecode.json') as f:
        bytecode = json.load(f)['bytecode']
except FileNotFoundError:
    print("Error: abi.json or bytecode.json not found.")
    # In production, you might want to exit or handle this more gracefully
    # exit(1) 

w3 = Web3(Web3.HTTPProvider(os.getenv("POLYGON_NODE_URL")))

# We only need deployer key for older logic, but good to keep if needed
deployer_key = os.getenv("DEPLOYER_PRIVATE_KEY")
if deployer_key:
    try:
        deployer_address = w3.eth.account.from_key(deployer_key).address
        print(f"Backend deployer wallet address: {deployer_address}")
    except Exception as e:
        print(f"Warning: Could not load deployer key: {e}")

arbiter_address = os.getenv("ARBITER_WALLET_ADDRESS")


# --- 2. DATABASE DEPENDENCY ---
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# --- 3. PYDANTIC MODELS ---
class UserCreate(BaseModel):
    walletAddress: str
    username: str
    email: str
    password: str
    role: str

class JobPost(BaseModel):
    clientWallet: str
    jobTitle: str
    description: str
    budget: float
    category: str

class BidPost(BaseModel):
    jobId: int
    freelancerWallet: str
    bidAmount: float
    proposalText: str

class AcceptBid(BaseModel):
    bidId: int
    contractAddress: str


# --- 4. API ENDPOINTS ---
@app.get("/")
def read_root():
    return {"message": "Welcome to the Delance dApp Backend v2"}

# --- USER ENDPOINTS ---
@app.get("/api/users/{wallet_address}")
def get_user_by_wallet(wallet_address: str, db: Session = Depends(get_db)):
    safe_wallet = Web3.to_checksum_address(wallet_address)
    user = db.query(User).filter(User.walletAddress == safe_wallet).first()
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user

@app.post("/api/users/")
def create_user(user: UserCreate, db: Session = Depends(get_db)):
    safe_wallet = Web3.to_checksum_address(user.walletAddress)
    db_user = db.query(User).filter(User.walletAddress == safe_wallet).first()
    
    if db_user:
        # Update existing user
        db_user.username = user.username
        db_user.email = user.email
        db_user.password = user.password
        db_user.role = user.role
    else:
        # Create new user
        db_user = User(
            walletAddress=safe_wallet, 
            username=user.username, 
            email=user.email, 
            password=user.password, 
            role=user.role
        )
        db.add(db_user)
        
    db.commit()
    db.refresh(db_user)
    return db_user

@app.get("/api/users/")
def get_all_users(db: Session = Depends(get_db)):
    return db.query(User).all()

# --- JOB ENDPOINTS ---
@app.post("/api/jobs/")
def post_job(job: JobPost, db: Session = Depends(get_db)):
    safe_client_wallet = Web3.to_checksum_address(job.clientWallet)
    
    # Check if user exists, if not create dummy (fallback)
    client_user = db.query(User).filter(User.walletAddress == safe_client_wallet).first()
    if not client_user:
        client_user = User(walletAddress=safe_client_wallet)
        db.add(client_user); db.commit()
        
    new_job = Job(
        jobTitle=job.jobTitle, 
        description=job.description, 
        budget=job.budget, 
        clientWallet=safe_client_wallet, 
        category=job.category, 
        status="OPEN" # Job is open for bids
    )
    db.add(new_job); db.commit(); db.refresh(new_job)
    return new_job

@app.get("/api/jobs/")
def get_all_jobs(db: Session = Depends(get_db)):
    return db.query(Job).all()

@app.get("/api/jobs/{job_id}")
def get_job_details(job_id: int, db: Session = Depends(get_db)):
    job = db.query(Job).filter(Job.id == job_id).first()
    if not job: 
        raise HTTPException(status_code=404, detail="Job not found")
    
    # Also fetch all bids associated with this job
    # We join with the User table to get the freelancer's username
    bids = db.query(Bid, User.username).join(User, Bid.freelancerWallet == User.walletAddress).filter(Bid.jobId == job_id).all()
    
    job_data = {k:v for k,v in job.__dict__.items() if not k.startswith('_')}
    
    # Format the bids to be useful for the frontend
    job_data['bids'] = []
    for bid, username in bids:
        bid_data = {k:v for k,v in bid.__dict__.items() if not k.startswith('_')}
        bid_data['freelancerUsername'] = username
        job_data['bids'].append(bid_data)
        
    return job_data

# --- NEW: DELETE JOB ENDPOINT ---
@app.delete("/api/jobs/{job_id}")
def delete_job(job_id: int, db: Session = Depends(get_db)):
    """
    Allows a client to delete a job if it is still OPEN.
    """
    job = db.query(Job).filter(Job.id == job_id).first()
    
    if not job:
        raise HTTPException(status_code=404, detail="Job not found")
        
    # Safety Check: Don't delete active smart contracts!
    if job.status != "OPEN":
        raise HTTPException(status_code=400, detail="Cannot delete a job that is active or completed.")

    # Delete associated bids first (to keep DB clean)
    db.query(Bid).filter(Bid.jobId == job_id).delete()
    
    # Delete the job
    db.delete(job)
    db.commit()
    
    return {"message": "Job deleted successfully"}


# --- BID ENDPOINTS ---
@app.post("/api/bids/")
def submit_bid(bid: BidPost, db: Session = Depends(get_db)):
    safe_freelancer_wallet = Web3.to_checksum_address(bid.freelancerWallet)

    # Auto-create freelancer if needed
    freelancer_user = db.query(User).filter(User.walletAddress == safe_freelancer_wallet).first()
    if not freelancer_user:
        freelancer_user = User(walletAddress=safe_freelancer_wallet)
        db.add(freelancer_user); db.commit()

    job = db.query(Job).filter(Job.id == bid.jobId, Job.status == "OPEN").first()
    if not job:
        raise HTTPException(status_code=404, detail="Job not found or is not open for bids")

    new_bid = Bid(
        jobId=bid.jobId,
        freelancerWallet=safe_freelancer_wallet,
        bidAmount=bid.bidAmount,
        proposalText=bid.proposalText
    )
    db.add(new_bid); db.commit(); db.refresh(new_bid)
    return new_bid

# --- CLIENT ACCEPTS A BID (After deploying/funding) ---
@app.post("/api/jobs/accept-bid/")
def accept_bid(data: AcceptBid, db: Session = Depends(get_db)):
    bid = db.query(Bid).filter(Bid.id == data.bidId).first()
    if not bid:
        raise HTTPException(status_code=404, detail="Bid not found")
        
    job = db.query(Job).filter(Job.id == bid.jobId, Job.status == "OPEN").first()
    if not job:
        raise HTTPException(status_code=404, detail="Job is not open for acceptance")

    # Update Job
    job.freelancerWallet = bid.freelancerWallet
    try:
        job.escrowContractAddress = Web3.to_checksum_address(data.contractAddress)
    except Exception:
         # Fallback if address is invalid or placeholder
         job.escrowContractAddress = data.contractAddress
         
    job.status = "IN_PROGRESS"
    
    # Update Bid
    bid.status = "ACCEPTED"
    
    db.commit()
    return {"message": "Bid accepted and contract address saved."}