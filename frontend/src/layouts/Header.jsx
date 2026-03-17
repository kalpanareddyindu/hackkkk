import React, { useState, useEffect } from 'react';
import { Menu, User } from 'lucide-react';

const Header = ({ title = "Adaptive Traffic Signal Optimization", subtitle = "Smart and Sustainable Cities Initiative" }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', second: '2-digit' });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'numeric', year: 'numeric' }).replace(/\//g, '/');
  };

  return (
    <header className="top-header">
      <div className="header-left">
        <button className="menu-toggle">
          <Menu size={24} />
        </button>
        <div className="header-title-wrapper">
          <span className="page-title">{title}</span>
          <span className="page-subtitle">{subtitle}</span>
        </div>
      </div>
      
      <div className="header-right">
        <div className="time-display">
          <span className="time-value">{formatTime(time)}</span>
          <span className="date-value">{formatDate(time)}</span>
        </div>
        <div className="user-profile">
          <User size={20} />
        </div>
      </div>
    </header>
  );
};

export default Header;
