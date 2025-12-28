import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Marketplace } from './pages/Marketplace';
import { PostJobPage } from './pages/PostJobPage';
import { JobPage } from './pages/JobPage';
import { FindTalentPage } from './pages/FindTalentPage';
import { SignupPage } from './pages/SignupPage';
import { LoginPage } from './pages/LoginPage';
import { GuidePage } from './pages/GuidePage';
import { AboutUsPage } from './pages/AboutUsPage';
import { ContactUsPage } from './pages/ContactUsPage';
// import { ThemeProvider } from './context/ThemeContext'; // Commented out to prevent crash if file missing
import './App.css'; 

function App() {
  return (
    // <ThemeProvider>
      <div className="App">
        <Navbar />
        <main style={{ flexGrow: 1 }}>
          <Routes>
            <Route path="/" element={<Marketplace />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/post-job" element={<PostJobPage />} />
            <Route path="/find-talent" element={<FindTalentPage />} />
            <Route path="/job/:jobId" element={<JobPage />} />
            <Route path="/guide" element={<GuidePage />} />
            <Route path="/about" element={<AboutUsPage />} />
            <Route path="/contact" element={<ContactUsPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    // </ThemeProvider>
  );
}
export default App;