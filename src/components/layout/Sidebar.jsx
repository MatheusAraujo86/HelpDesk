import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Ticket, Settings, Users, LogOut } from 'lucide-react';
import { useAuth } from '../../context/hooks.js';
import { useUI } from '../../context/hooks.js';
import './Sidebar.css';

const Sidebar = () => {
  const { user, logout } = useAuth();
  const { sidebarOpen } = useUI();
  const location = useLocation();

  const menuItems = [
    { 
      label: 'Dashboard', 
      icon: LayoutDashboard, 
      path: '/dashboard',
      roles: ['admin', 'user']
    },
    { 
      label: 'Meus Chamados', 
      icon: Ticket, 
      path: '/my-tickets',
      roles: ['admin', 'user']
    },
    { 
      label: 'Usuários', 
      icon: Users, 
      path: '/users',
      roles: ['admin']
    },
    { 
      label: 'Configurações', 
      icon: Settings, 
      path: '/settings',
      roles: ['admin', 'user']
    },
  ];

  const isActive = (path) => location.pathname === path;
  const canAccess = (roles) => roles.includes(user?.role);

  return (
    <aside className={`sidebar ${sidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
      <nav className="sidebar-nav">
        {menuItems.map(item => {
          if (!canAccess(item.roles)) return null;
          
          const Icon = item.icon;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`sidebar-link ${isActive(item.path) ? 'sidebar-link-active' : ''}`}
              title={item.label}
            >
              <Icon className="w-5 h-5" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
