import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const analyticsData = [
  { time: '03:00', value: 200 },
  { time: '09:00', value: 1200 },
  { time: '15:00', value: 900 },
  { time: '21:00', value: 1700 },
  { time: '00:00', value: 200 },
];

const weeklyData = [
  { day: 'Mon', value: 65 },
  { day: 'Tue', value: 68 },
  { day: 'Wed', value: 72 },
  { day: 'Thu', value: 70 },
  { day: 'Fri', value: 75 },
  { day: 'Sat', value: 45 },
  { day: 'Sun', value: 38 },
];

const Analytics = () => {
  return (
    <>
      <div className="grid-3">
        <div className="card">
          <div className="text-secondary" style={{fontSize: '14px', marginBottom: '16px'}}>Peak Time: 07:00-09:00</div>
          <div className="flex-between">
            <span className="text-secondary">Vehicles</span>
            <span className="text-3xl">3,456</span>
          </div>
          <div className="flex-between" style={{marginTop: '16px'}}>
            <span className="text-secondary">Avg Speed</span>
            <span className="text-green font-bold">25 km/h</span>
          </div>
        </div>
        
        <div className="card">
          <div className="text-secondary" style={{fontSize: '14px', marginBottom: '16px'}}>Peak Time: 12:00-13:00</div>
          <div className="flex-between">
            <span className="text-secondary">Vehicles</span>
            <span className="text-3xl">2,134</span>
          </div>
          <div className="flex-between" style={{marginTop: '16px'}}>
            <span className="text-secondary">Avg Speed</span>
            <span className="text-green font-bold">35 km/h</span>
          </div>
        </div>
        
        <div className="card">
          <div className="text-secondary" style={{fontSize: '14px', marginBottom: '16px'}}>Peak Time: 17:00-19:00</div>
          <div className="flex-between">
            <span className="text-secondary">Vehicles</span>
            <span className="text-3xl">4,234</span>
          </div>
          <div className="flex-between" style={{marginTop: '16px'}}>
            <span className="text-secondary">Avg Speed</span>
            <span className="text-green font-bold">22 km/h</span>
          </div>
        </div>
      </div>
      
      <div className="grid-2">
        <div className="card">
          <h3 className="card-title">Vehicles Detected Per Hour</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={analyticsData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00d19a" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#00d19a" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                <XAxis dataKey="time" stroke="var(--text-secondary)" />
                <YAxis stroke="var(--text-secondary)" ticks={[0, 450, 900, 1350, 1800]} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }} />
                <Area type="monotone" dataKey="value" stroke="#00d19a" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        
        <div className="card">
          <div className="flex-between">
            <h3 className="card-title">Weekly Congestion Trends</h3>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                <XAxis dataKey="day" stroke="var(--text-secondary)" />
                <YAxis stroke="var(--text-secondary)" ticks={[0, 25, 50, 75, 100]} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }} />
                <Line type="monotone" dataKey="value" stroke="#8b5cf6" strokeWidth={2} dot={{ fill: '#8b5cf6', r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginTop: '16px', fontSize: '12px' }}>
            <span style={{ color: '#00d19a' }}>-o- Morning</span>
            <span style={{ color: '#eab308' }}>-o- Afternoon</span>
            <span style={{ color: '#ef4444' }}>-o- Evening</span>
            <span style={{ color: '#8b5cf6' }}>-o- Night</span>
          </div>
        </div>
      </div>
    </>
  );
};

export default Analytics;
