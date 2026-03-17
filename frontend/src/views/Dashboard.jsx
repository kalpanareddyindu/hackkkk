import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Wind, Activity, CloudFog } from 'lucide-react';
import VideoAnalyzer from '../components/VideoAnalyzer';

const congestionData = [
  { time: '00:00', level: 20 },
  { time: '04:00', level: 15 },
  { time: '08:00', level: 65 },
  { time: '12:00', level: 48 },
  { time: '16:00', level: 80 },
  { time: '23:59', level: 30 },
];

const Dashboard = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <VideoAnalyzer />
      
      <div className="grid-2">
        <div className="card">
          <h3 className="card-title">24-Hour Traffic Congestion</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={congestionData}>
                <defs>
                  <linearGradient id="colorLevel" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00d19a" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#00d19a" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                <XAxis dataKey="time" stroke="var(--text-secondary)" />
                <YAxis stroke="var(--text-secondary)" />
                <Tooltip contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)' }} />
                <Area type="monotone" dataKey="level" stroke="#00d19a" fillOpacity={1} fill="url(#colorLevel)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <div className="flex-between" style={{ marginBottom: '16px' }}>
            <h3 className="card-title" style={{ margin: 0 }}>IoT Environmental Sensors</h3>
            <span className="pill green" style={{ fontSize: '12px', padding: '4px 12px' }}>Active</span>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', flex: 1 }}>
            
            <div style={{ background: 'var(--bg-card-hover)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '14px' }}>
                <Activity size={16} /> AQI (City Avg)
              </div>
              <div style={{ fontSize: '28px', fontWeight: 'bold', color: 'var(--traffic-yellow)' }}>
                68 <span style={{ fontSize: '12px', fontWeight: 'normal', color: 'var(--text-secondary)' }}>Moderate</span>
              </div>
            </div>

            <div style={{ background: 'var(--bg-card-hover)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', fontSize: '14px' }}>
                <CloudFog size={16} /> PM2.5 Levels
              </div>
              <div style={{ fontSize: '28px', fontWeight: 'bold', color: 'var(--accent-primary)' }}>
                12 <span style={{ fontSize: '12px', fontWeight: 'normal', color: 'var(--text-secondary)' }}>µg/m³</span>
              </div>
            </div>

            <div style={{ gridColumn: '1 / -1', background: 'rgba(16, 185, 129, 0.05)', border: '1px solid rgba(16, 185, 129, 0.2)', borderRadius: '8px', padding: '16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                 <div style={{ background: 'rgba(16, 185, 129, 0.2)', padding: '8px', borderRadius: '50%', color: 'var(--accent-primary)' }}>
                   <Wind size={20} />
                 </div>
                 <div>
                   <div style={{ fontSize: '14px', fontWeight: 600 }}>CO₂ Emissions Prevented</div>
                   <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>via Adaptive Signal Idling Reduction</div>
                 </div>
               </div>
               <div style={{ fontSize: '24px', fontWeight: 700, color: 'var(--accent-primary)' }}>1,430kg</div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
