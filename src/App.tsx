import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import AnnouncementBar from './components/AnnouncementBar';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Labs from './pages/Labs';
import LabDetails from './pages/LabDetails';
import Tournament from './pages/Tournament';
import BackgroundAnimation from './components/BackgroundAnimation';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-cyber-dark text-white relative overflow-hidden">
        <BackgroundAnimation />
        <AnnouncementBar />
        <Navbar />
        <main className="relative z-10">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/labs" element={<Labs />} />
            <Route path="/lab/:id" element={<LabDetails />} />
            <Route path="/tournament" element={<Tournament />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;