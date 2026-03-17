import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import TopNavbar from './TopNavbar';
import Header from './Header';

const MainLayout = ({ setAuth }) => {
  const location = useLocation();
  
  // Optional: Update title based on active route
  let title = "Adaptive Traffic Signal Optimization";
  
  if (location.pathname === '/live-traffic') title = "Live Traffic Monitoring";
  if (location.pathname === '/analytics') title = "Traffic Analytics Dashboard";
  if (location.pathname === '/digital-twin') title = "City Traffic Map";
  if (location.pathname === '/alerts') title = "Alerts & Notifications";
  if (location.pathname === '/green-routes') title = "Green Routes AI";

  return (
    <div className="layout-column">
      <TopNavbar />
      <div className="main-wrapper">
        {location.pathname !== '/' && <Header title={title} />}
        <main className="page-content" style={{ padding: location.pathname === '/' ? '0' : '24px 32px' }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
