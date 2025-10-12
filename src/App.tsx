import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Dashboard from './components/Dashboard';
import GreenStore from './components/GreenStore';
import Challenges from './components/Challenges';
import CarbonOffset from './components/CarbonOffset';
import Corporate from './components/Corporate';
import AIRecommendations from './components/AIRecommendations';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProtectedRoute from './components/Auth/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-white">
          <Header />
          <Routes>
            <Route path="/" element={
              <>
                <Hero />
                <Features />
                <About />
                <Contact />
              </>
            } />
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            <Route path="/store" element={<GreenStore />} />
            <Route path="/challenges" element={
              <ProtectedRoute>
                <Challenges />
              </ProtectedRoute>
            } />
            <Route path="/offset" element={
              <ProtectedRoute>
                <CarbonOffset />
              </ProtectedRoute>
            } />
            <Route path="/corporate" element={<Corporate />} />
            <Route path="/ai-tips" element={
              <ProtectedRoute>
                <AIRecommendations />
              </ProtectedRoute>
            } />
          </Routes>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;