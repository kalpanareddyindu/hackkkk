import React from 'react';
import { AlertTriangle, AlertCircle, TrendingUp, BellRing, X } from 'lucide-react';

const alerts = [
  { id: 1, type: 'emergency', title: 'Emergency Vehicle Override', desc: 'AI Siren & Optical detection triggered at Node 4. Preempting all orthogonal signals to RED. Activating Green Wave for responding Ambulance.', location: 'Oak St & 2nd Ave', time: 'Just now', unread: true },
  { id: 2, type: 'warning', title: 'High Congestion / Accident Detected', desc: 'Sudden stoppage detected across 3 lanes. Probability of accident 89%. Expanding green phase to flush traffic.', location: 'Main St & 1st Ave', time: '15 min ago', unread: true },
  { id: 3, type: 'optimization', title: 'Reinforcement Learning Update', desc: 'Night-time Q-Learning model applied new weights based on historical PM2.5 data. Reduced idling time by 12%.', location: 'City Wide', time: '1 hr ago', unread: false },
  { id: 4, type: 'emergency', title: 'Fire Truck Preemption', desc: 'GPS Priority signal received from Fire Engine 04. Route cleared.', location: 'Pine & 3rd', time: '2 hrs ago', unread: false },
];

const Alerts = () => {
  return (
    <>
      <div className="flex-between" style={{marginBottom: '24px'}}>
        <div className="text-secondary">System alerts and automated adjustments</div>
        <div className="pill green" style={{fontSize: '14px', border: '1px solid #00d19a', padding: '6px 16px'}}>
          2 Unread
        </div>
      </div>
      
      <div className="grid-4" style={{marginBottom: '32px'}}>
        <div className="card">
          <div className="flex-between" style={{marginBottom: '16px'}}>
            <span className="card-title" style={{marginBottom: 0}}>Total Alerts</span>
            <AlertTriangle color="#94a3b8" size={20} />
          </div>
          <div className="text-3xl" style={{marginBottom: '8px'}}>5</div>
          <div className="text-secondary" style={{fontSize: '12px'}}>Last 24 hours</div>
        </div>
        
        <div className="card">
          <div className="flex-between" style={{marginBottom: '16px'}}>
            <span className="card-title" style={{marginBottom: 0}}>Warnings</span>
            <AlertTriangle color="#eab308" size={20} />
          </div>
          <div className="text-3xl" style={{marginBottom: '8px'}}>2</div>
          <div className="text-yellow" style={{fontSize: '12px'}}>High priority</div>
        </div>
        
        <div className="card">
          <div className="flex-between" style={{marginBottom: '16px'}}>
            <span className="card-title" style={{marginBottom: 0}}>Optimizations</span>
            <TrendingUp color="#10b981" size={20} />
          </div>
          <div className="text-3xl" style={{marginBottom: '8px'}}>2</div>
          <div className="text-green" style={{fontSize: '12px'}}>Automatic adjustments</div>
        </div>

        <div className="card">
          <div className="flex-between" style={{marginBottom: '16px'}}>
            <span className="card-title" style={{marginBottom: 0}}>Emergency</span>
            <BellRing color="#ef4444" size={20} />
          </div>
          <div className="text-3xl" style={{marginBottom: '8px'}}>1</div>
          <div className="text-red" style={{fontSize: '12px'}}>Priority activations</div>
        </div>
      </div>
      
      <div className="card">
        <h3 className="card-title" style={{marginBottom: '24px'}}>Recent Alerts</h3>
        
        <div className="flex-column gap-4">
          {alerts.map(alert => (
            <div key={alert.id} className="alert-item" style={{position: 'relative'}}>
              {alert.unread && (
                <div style={{position: 'absolute', top: 16, right: 16, width: 8, height: 8, borderRadius: '50%', background: '#00d19a'}}></div>
              )}
              
              <div className="alert-icon-wrapper" style={{
                background: alert.type === 'warning' ? 'rgba(234,179,8,0.1)' : alert.type === 'emergency' ? 'rgba(239,68,68,0.1)' : 'rgba(16,185,129,0.1)',
                color: alert.type === 'warning' ? '#eab308' : alert.type === 'emergency' ? '#ef4444' : '#10b981',
                border: `1px solid ${alert.type === 'warning' ? 'rgba(234,179,8,0.3)' : alert.type === 'emergency' ? 'rgba(239,68,68,0.3)' : 'rgba(16,185,129,0.3)'}`
              }}>
                {alert.type === 'warning' && <AlertTriangle size={20} />}
                {alert.type === 'emergency' && <AlertCircle size={20} />}
                {alert.type === 'optimization' && <CheckCircle2 size={20} />}
              </div>
              
              <div style={{flex: 1}}>
                <div className="flex-between" style={{marginBottom: '8px'}}>
                  <h4 style={{fontSize: '16px', fontWeight: 600, margin: 0}}>{alert.title}</h4>
                  <div style={{display: 'flex', alignItems: 'center', gap: '16px'}}>
                    <span style={{fontSize: '12px', color: '#94a3b8'}}>{alert.time}</span>
                  </div>
                </div>
                <p style={{fontSize: '14px', color: '#94a3b8', margin: '0 0 12px 0'}}>{alert.desc}</p>
                <div className="flex-between">
                  <span style={{fontSize: '12px', color: '#64748b'}}>Location: {alert.location}</span>
                  {alert.unread && <button style={{background: 'none', border: 'none', color: '#00d19a', fontSize: '12px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px'}}>Mark as Read <X size={14} color="#94a3b8" /></button>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

// Re-using Check icon from above since it's cleaner to define it local to the file or just use lucide again
import { CheckCircle2 } from 'lucide-react';

export default Alerts;
