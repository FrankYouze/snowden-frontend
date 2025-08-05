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
// import OAuthCallback from './pages/OAuthCallback';
import OAuthCallback from './pages/OauthCallback';
import BackgroundAnimation from './components/BackgroundAnimation';
import { AuthProvider,useAuth } from './contexts/AuthContext';

function AppRoutes() {
  const { isAuthenticated, loading } = useAuth();


  if (loading) {
  return (
    <div className="flex justify-center items-center min-h-screen bg-black relative overflow-hidden">
      {/* Animated grid background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-cyan-900/20"></div>
      <div className="absolute inset-0" 
           style={{
             backgroundImage: `linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px),
                              linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)`,
             backgroundSize: '50px 50px'
           }}>
      </div>
      
      {/* Loading content */}
      <div className="relative z-10 text-center">
        {/* Spinning neon ring */}
        <div className="w-16 h-16 border-4 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin mb-6 mx-auto shadow-lg shadow-cyan-400/50"></div>
        
        {/* Glitchy text */}
        <div className="text-cyan-400 text-xl font-mono tracking-wider uppercase animate-pulse">
          <span className="relative">
            Loading
            <span className="absolute inset-0 text-pink-500 animate-ping opacity-30">Loading</span>
          </span>
          <span className="animate-bounce">...</span>
        </div>
        
        {/* Scanning line effect */}
        <div className="w-64 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent mt-4 animate-pulse"></div>
      </div>
      
      {/* Corner accents */}
      <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-cyan-400 opacity-60"></div>
      <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-cyan-400 opacity-60"></div>
      <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-cyan-400 opacity-60"></div>
      <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-cyan-400 opacity-60"></div>
    </div>
  );
}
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
                <Route 
        path="/auth/callback/:provider" 
        element={<OAuthCallback />} 
      />
            <Route path="/labs" element={<Labs />} />
            <Route path="/lab/:id" element={<LabDetails />} />
            <Route path="/tournament" element={<Tournament />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}
function App() {
  return (
    
      <AuthProvider>
        <div className="App">
          <AppRoutes />
        </div>
      </AuthProvider>
    
  );
}

export default App;