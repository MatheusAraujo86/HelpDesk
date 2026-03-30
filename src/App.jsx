import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { TicketProvider } from './context/TicketContext';
import { UIProvider } from './context/UIContext';
import ProtectedRoute from './components/common/ProtectedRoute';
import Layout from './components/layout/Layout';
import Toast from './components/common/Toast';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import TicketsList from './pages/TicketsList';
import CreateTicket from './pages/CreateTicket';
import TicketDetails from './pages/TicketDetails';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import MyTickets from './pages/MyTickets';

import './App.css';

function App() {
  return (
    <Router>
      <AuthProvider>
        <TicketProvider>
          <UIProvider>
            <Routes>
              {/* Public Routes */}
              <Route path="/login" element={<Login />} />

              {/* Protected Routes */}
              <Route
                path="/*"
                element={
                  <ProtectedRoute>
                    <Layout>
                      <Routes>
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/tickets" element={<TicketsList />} />
                        <Route path="/tickets/create" element={<CreateTicket />} />
                        <Route path="/tickets/:id" element={<TicketDetails />} />
                        <Route path="/my-tickets" element={<MyTickets />} />
                        <Route path="/profile" element={<Profile />} />
                        <Route path="/settings" element={<Settings />} />
                        <Route path="/" element={<Navigate to="/dashboard" />} />
                      </Routes>
                    </Layout>
                  </ProtectedRoute>
                }
              />
            </Routes>
            <Toast />
          </UIProvider>
        </TicketProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;
