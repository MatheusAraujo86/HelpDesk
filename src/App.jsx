import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import { TicketProvider } from './context/TicketContext.jsx';
import { UIProvider } from './context/UIContext.jsx';
import ProtectedRoute from './components/common/ProtectedRoute.jsx';
import Layout from './components/layout/Layout.jsx';
import Toast from './components/common/Toast.jsx';

// Pages
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import TicketsList from './pages/TicketsList.jsx';
import CreateTicket from './pages/CreateTicket.jsx';
import TicketDetails from './pages/TicketDetails.jsx';
import Profile from './pages/Profile.jsx';
import Settings from './pages/Settings.jsx';
import MyTickets from './pages/MyTickets.jsx';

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
