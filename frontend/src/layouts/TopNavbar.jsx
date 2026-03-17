import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Video, BarChart3, Map, Bell, MapPin, Leaf, Home, Cpu } from 'lucide-react';

const TopNavbar = () => {
  const navItems = [
    { name: 'Home', path: '/', icon: <Home size={18} /> },
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard size={18} /> },
    { name: 'Live Traffic', path: '/live-traffic', icon: <Video size={18} /> },
    { name: 'Digital Twin Model', path: '/digital-twin', icon: <Map size={18} /> },
    { name: 'Green Routes AI', path: '/green-routes', icon: <Leaf size={18} /> },
    { name: 'Analytics', path: '/analytics', icon: <BarChart3 size={18} /> },
    { name: 'Live Alerts', path: '/alerts', icon: <Bell size={18} /> },
  ];

  return (
    <nav className="top-navbar">
      <div className="top-navbar-logo">
        <MapPin size={24} color="var(--accent-primary)" />
        <span className="logo-text">Smart Traffic AI</span>
      </div>
      <div className="top-navbar-links">
        {navItems.map((item) => (
          <NavLink 
            key={item.path} 
            to={item.path} 
            className={({ isActive }) => `top-nav-item ${isActive ? 'active' : ''}`}
            end={item.path === '/'}
          >
            {item.icon}
            <span>{item.name}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default TopNavbar;
