import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';

// Views
import Home from './views/Home';
import Dashboard from './views/Dashboard';
import LiveTraffic from './views/LiveTraffic';
import Analytics from './views/Analytics';
import CityMap from './views/CityMap';
import Alerts from './views/Alerts';
import GreenRoutes from './views/GreenRoutes';

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="live-traffic" element={<LiveTraffic />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="digital-twin" element={<CityMap />} />
        <Route path="alerts" element={<Alerts />} />
        <Route path="green-routes" element={<GreenRoutes />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}

export default App;
