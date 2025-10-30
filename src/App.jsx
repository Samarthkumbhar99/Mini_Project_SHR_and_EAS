import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/Auth/ProtectedRoute';
import Login from './components/Auth/Login';
import SignUp from './components/Auth/SignUp';
import AdminDashboard from './pages/AdminDashboard';
import PatientManagement from './pages/PatientManagement';
import EHRDashboard from './pages/EHRDashboard';
import EmergencyAlerts from './pages/EmergencyAlerts';

import './App.css';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App">
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            
            {/* Protected Routes */}
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            } />
            
            <Route path="/patients" element={
              <ProtectedRoute>
                <PatientManagement />
              </ProtectedRoute>
            } />
            
            <Route path="/patients/add" element={
              <ProtectedRoute>
                <PatientManagement />
              </ProtectedRoute>
            } />
            
            <Route path="/patients/search" element={
              <ProtectedRoute>
                <PatientManagement />
              </ProtectedRoute>
            } />
            
            <Route path="/ehr" element={
              <ProtectedRoute>
                <EHRDashboard />
              </ProtectedRoute>
            } />
            
            <Route path="/ehr/patient/:patientId" element={
              <ProtectedRoute>
                <EHRDashboard />
              </ProtectedRoute>
            } />
            
            <Route path="/emergency" element={
              <ProtectedRoute>
                <EmergencyAlerts />
              </ProtectedRoute>
            } />
            
            <Route path="/emergency/new" element={
              <ProtectedRoute>
                <EmergencyAlerts />
              </ProtectedRoute>
            } />
            

            
            {/* Default redirect */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            
            {/* Catch all route */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;