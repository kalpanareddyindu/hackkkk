import React, { useState, useEffect } from 'react';
import { Car, Bike, Truck, Bus, Video, MapPin, Activity, AlertTriangle, TrendingUp, TrendingDown } from 'lucide-react';

// Mock data for 4 different camera feeds
const MOCK_CAMERAS = [
  {
    id: 'CAM-001',
    name: 'Silk Board Junction',
    status: 'Active',
    density: 'High',
    videoSrc: 'https://cdn.pixabay.com/video/2021/08/04/83866-584742459_large.mp4',
    metrics: { cars: 248, bikes: 54, trucks: 12, buses: 3 }
  },
  {
    id: 'CAM-002',
    name: 'Koramangala 100ft',
    status: 'Active',
    density: 'Medium',
    videoSrc: 'https://cdn.pixabay.com/video/2019/11/04/28731-371457497_large.mp4',
    metrics: { cars: 112, bikes: 28, trucks: 4, buses: 1 }
  },
  {
    id: 'CAM-003',
    name: 'Hebbal Flyover',
    status: 'Active',
    density: 'Low',
    videoSrc: 'https://cdn.pixabay.com/video/2020/05/27/40306-425488583_large.mp4',
    metrics: { cars: 45, bikes: 2, trucks: 18, buses: 0 }
  },
  {
    id: 'CAM-004',
    name: 'Tin Factory Route',
    status: 'Intermittent',
    density: 'High',
    videoSrc: 'https://cdn.pixabay.com/video/2020/04/09/35813-408991448_large.mp4',
    metrics: { cars: 185, bikes: 90, trucks: 2, buses: 8 }
  }
];

// Independent CCTV Cell Component simulating isolated tracking per video feed
const CCTVCell = ({ camera }) => {
  const [liveMetrics, setLiveMetrics] = useState(camera.metrics);
  const [detections, setDetections] = useState([]);

  // Fluctuate stats
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveMetrics(prev => ({
        cars: Math.max(0, prev.cars + Math.floor(Math.random() * 5) - 2),
        bikes: Math.max(0, prev.bikes + Math.floor(Math.random() * 3) - 1),
        trucks: Math.max(0, prev.trucks + Math.floor(Math.random() * 3) - 1),
        buses: prev.buses
      }));
    }, 3000 + Math.random() * 2000); // randomize stagger

    return () => clearInterval(interval);
  }, []);

  // Fluctuate bounding boxes independent of other cells
  useEffect(() => {
    const boxInterval = setInterval(() => {
      const newDetections = [];
      const numCars = Math.min(liveMetrics.cars, 3);
      for(let i=0; i<numCars; i++) {
        newDetections.push({
          id: `car-${i}`, type: 'Car', color: '#3b82f6',
          top: 30 + Math.random() * 40, left: 10 + Math.random() * 70, 
          width: 80 + Math.random() * 40, height: 60 + Math.random() * 30,
          confidence: (85 + Math.random() * 14).toFixed(1)
        });
      }
      const numBikes = Math.min(liveMetrics.bikes, 1);
      for(let i=0; i<numBikes; i++) {
        newDetections.push({
          id: `bike-${i}`, type: 'Bike', color: '#10b981',
          top: 40 + Math.random() * 40, left: 10 + Math.random() * 70,
          width: 40 + Math.random() * 20, height: 50 + Math.random() * 20,
          confidence: (80 + Math.random() * 15).toFixed(1)
        });
      }
      setDetections(newDetections);
    }, 2000 + Math.random() * 1000); // 2s - 3s interval

    setDetections([{ id: 'init', type: 'Car', color: '#3b82f6', top: 50, left: 50, width: 90, height: 60, confidence: '92.0' }]);
    return () => clearInterval(boxInterval);
  }, [liveMetrics]);

  return (
    <div className="card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', position: 'relative', border: camera.density === 'High' ? '1px solid #ef4444' : '1px solid var(--border-color)' }}>
      {/* Absolute Header Overlay */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', background: 'linear-gradient(to bottom, rgba(0,0,0,0.8), transparent)', zIndex: 10 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'white', fontWeight: 'bold', fontSize: '14px', textShadow: '0 2px 4px rgba(0,0,0,0.8)' }}>
            <Video size={14} /> {camera.id}
          </div>
          <div style={{ color: 'rgba(255,255,255,0.8)', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '4px', textShadow: '0 1px 2px rgba(0,0,0,0.8)' }}>
            <MapPin size={10} /> {camera.name}
          </div>
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(239, 68, 68, 0.2)', color: '#ef4444', padding: '2px 8px', borderRadius: '12px', fontSize: '10px', fontWeight: 'bold', border: '1px solid rgba(239, 68, 68, 0.5)' }}>
          <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: 'currentColor', animation: 'pulse 1.5s infinite' }}></div>
          REC
        </div>
      </div>

      {/* Video Player Background */}
      <div style={{ flex: 1, position: 'relative', background: '#000', height: '260px' }}>
        <video 
          src={camera.videoSrc} 
          autoPlay 
          loop 
          muted 
          style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }}
        />
        
        {/* CCTV Scan Line overlay */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundSize: '100% 4px', backgroundImage: 'linear-gradient(to bottom, rgba(255,255,255,0.05) 50%, transparent 50%)', pointerEvents: 'none' }}></div>

        {/* Bounding Boxes */}
        {detections.map(det => (
           <div key={det.id} style={{
             position: 'absolute', top: `${det.top}%`, left: `${det.left}%`, width: `${det.width}px`, height: `${det.height}px`, 
             border: `1.5px solid ${det.color}`, background: `${det.color}11`, pointerEvents: 'none', transition: 'all 2s ease-in-out'
           }}>
             <div style={{ position: 'absolute', top: '-16px', left: '-1px', background: det.color, color: '#fff', padding: '1px 4px', fontSize: '9px', fontWeight: 'bold', borderTopRightRadius: '2px' }}>
               {det.type} {det.confidence}%
             </div>
           </div>
        ))}
      </div>

      {/* Footer Metrics Row */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '8px 12px', background: 'var(--bg-glass)', backdropFilter: 'blur(4px)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-color)' }}>
         <div style={{ display: 'flex', gap: '12px', fontSize: '11px', color: 'var(--text-secondary)' }}>
           <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Car size={12} color="#3b82f6" /> {liveMetrics.cars}</span>
           <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Bike size={12} color="#10b981" /> {liveMetrics.bikes}</span>
           <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Truck size={12} color="#f97316" /> {liveMetrics.trucks}</span>
         </div>
         {camera.density === 'High' && (
           <div style={{ color: '#ef4444', fontSize: '11px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px' }}>
             <AlertTriangle size={12} /> CRITICAL
           </div>
         )}
      </div>
    </div>
  );
};

const LiveTraffic = () => {

  return (
    <>
      <div className="flex-between" style={{ marginBottom: '16px' }}>
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: 600 }}>CCTV Traffic Matrix</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Simultaneous multi-stream node monitoring</p>
        </div>
        <div className="pill yellow" style={{ fontSize: '14px' }}>
          <Activity size={16} /> Grid Status: 4 Nodes Active
        </div>
      </div>
      
      {/* Top Global Metric Cards */}
      <div className="grid-4" style={{ marginBottom: '24px' }}>
        <MetricCard title="Total Network Cars" value="590" icon={<Car size={20} />} color="#3b82f6" trend="+12%" isUp={true} />
        <MetricCard title="Total Network Bikes" value="174" icon={<Bike size={20} />} color="#10b981" trend="+5%" isUp={true} />
        <MetricCard title="Total Network Trucks" value="36" icon={<Truck size={20} />} color="#f97316" trend="-2%" isUp={false} />
        <MetricCard title="Area Congestion" value="Critical" icon={<AlertTriangle size={20} />} color="#ef4444" trend="+1 Node" isUp={true} />
      </div>
      
      {/* Main 2x2 CCTV Grid Layout */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '20px' }}>
        {MOCK_CAMERAS.map((cam) => (
          <CCTVCell key={cam.id} camera={cam} />
        ))}
      </div>
    </>
  );
};

// Helper component for the top metric blocks
const MetricCard = ({ title, value, icon, color, trend, isUp }) => (
  <div className="card metric-card" style={{ padding: '20px' }}>
    <div className="metric-card-header" style={{ marginBottom: '12px' }}>
      <span className="metric-card-title" style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>{title}</span>
      <div style={{ color: color, background: `${color}15`, padding: '8px', borderRadius: '8px' }}>
        {icon}
      </div>
    </div>
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px' }}>
      <div className="metric-card-value" style={{ fontSize: '28px', margin: 0 }}>{value}</div>
      <div style={{ 
        display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', fontWeight: 600, marginBottom: '6px',
        color: isUp ? 'var(--traffic-red)' : 'var(--accent-primary)' /* Usually UP means more traffic = bad */
      }}>
        {isUp ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
        {trend}
      </div>
    </div>
  </div>
);

export default LiveTraffic;
