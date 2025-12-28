from sqlalchemy import create_engine, Column, String, Text, ARRAY, Integer, ForeignKey, Float
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import relationship, sessionmaker
from dotenv import load_dotenv
import os

load_dotenv()
DATABASE_URL = os.getenv("DATABASE_URL")

if not DATABASE_URL:
    raise ValueError("DATABASE_URL environment variable is not set. Please check your .env file.")

try:
    engine = create_engine(DATABASE_URL)
except Exception as e:
    print(f"Error connecting to database: {e}")
    exit(1)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class User(Base):
    __tablename__ = "users"
    walletAddress = Column(String(42), primary_key=True, index=True)
    username = Column(String, nullable=True)
    email = Column(String, unique=True, index=True, nullable=True)
    password = Column(String, nullable=True) 
    role = Column(String(20), nullable=True)
    bio = Column(Text, nullable=True)
    skills = Column(ARRAY(String), nullable=True)

class Job(Base):
    __tablename__ = "jobs"
    id = Column(Integer, primary_key=True, index=True)
    jobTitle = Column(String, index=True)
    description = Column(Text)
    budget = Column(Float, nullable=False)
    category = Column(String(100), nullable=True, index=True)
    
    clientWallet = Column(String(42), ForeignKey("users.walletAddress"), nullable=False)
    
    # These are now nullable, filled only when a bid is accepted
    freelancerWallet = Column(String(42), ForeignKey("users.walletAddress"), nullable=True)
    escrowContractAddress = Column(String(42), unique=True, nullable=True)
    
    # OPEN = Taking bids, IN_PROGRESS = Bid accepted & funded
    status = Column(String, default="OPEN") 
    
    client = relationship("User", foreign_keys=[clientWallet])
    freelancer = relationship("User", foreign_keys=[freelancerWallet])
    
    # Relationship to Bids
    bids = relationship("Bid", back_populates="job")

# --- NEW TABLE FOR BIDS ---
class Bid(Base):
    __tablename__ = "bids"
    
    id = Column(Integer, primary_key=True, index=True)
    jobId = Column(Integer, ForeignKey("jobs.id"), nullable=False)
    freelancerWallet = Column(String(42), ForeignKey("users.walletAddress"), nullable=False)
    
    bidAmount = Column(Float, nullable=False)
    proposalText = Column(Text, nullable=True)
    
    # PENDING = Submitted, ACCEPTED = Client chose this bid
    status = Column(String, default="PENDING") 

    job = relationship("Job", back_populates="bids")
    freelancer = relationship("User", foreign_keys=[freelancerWallet])

def create_tables():
    print("Connecting to database to create tables...")
    Base.metadata.create_all(bind=engine)
    print("Tables 'users', 'jobs', and 'bids' created successfully.")

if __name__ == "__main__":
    create_tables()