import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ParticleProvider } from './context/ParticleContext'; // Import ParticleProvider
import LandingPage from './pages/LandingPage';
import AuthPage from './pages/AuthPage';
import Dashboard from './pages/Dashboard';
import Onboarding from './pages/Onboarding';
import ProgramSetup from './pages/ProgramSetup';
import Workflow from './pages/Workflow';
import LFAResultPage from './pages/LFAResultPage';

const PrivateRoute = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/auth" />;
};

function App() {
  return (
    <AuthProvider>
      <ParticleProvider> {/* Wrap with ParticleProvider */}
        <Router>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/dashboard" element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            } />
            <Route path="/onboarding" element={
              <PrivateRoute>
                <Onboarding />
              </PrivateRoute>
            } />
            <Route path="/program/new" element={
              <PrivateRoute>
                <ProgramSetup />
              </PrivateRoute>
            } />
            {/* Legacy route support if needed, or redirect */}
            <Route path="/program/:id" element={
              <PrivateRoute>
                <Workflow />
              </PrivateRoute>
            } />
            {/* NEW LFA Result Page */}
            <Route path="/lfa/:id" element={
              <PrivateRoute>
                <LFAResultPage />
              </PrivateRoute>
            } />
          </Routes>
        </Router>
      </ParticleProvider>
    </AuthProvider>
  );
}

export default App;
