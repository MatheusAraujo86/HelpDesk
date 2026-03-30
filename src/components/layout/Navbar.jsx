import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, LogOut, User, Settings } from 'lucide-react';
import { useAuth } from '../../context/hooks.js';
import { useUI } from '../../context/hooks.js';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { sidebarOpen, setSidebarOpen } = useUI();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <div className="navbar-left">
          <button 
            className="navbar-menu-btn" 
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu className="w-6 h-6" />
          </button>
          <Link to="/dashboard" className="navbar-logo">
            <span className="navbar-logo-text">HelpDesk</span>
          </Link>
        </div>

        <div className="navbar-right">
          <div className="navbar-user-info">
            <span className="navbar-user-name">{user?.name}</span>
            <span className="navbar-user-role">{user?.role}</span>
          </div>
          
          <div className="navbar-menu">
            <Link to="/profile" className="navbar-menu-item" title="Perfil">
              <User className="w-5 h-5" />
            </Link>
            <Link to="/settings" className="navbar-menu-item" title="Configurações">
              <Settings className="w-5 h-5" />
            </Link>
            <button 
              className="navbar-menu-item navbar-logout"
              onClick={handleLogout}
              title="Sair"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
