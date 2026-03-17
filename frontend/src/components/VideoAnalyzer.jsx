import React, { useState, useEffect, useRef } from 'react';
import { Camera, Activity, AlertCircle, Compass, Upload } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const VideoAnalyzer = () => {
  const [mediaSrc, setMediaSrc] = useState(null);
  const fileInputRef = useRef(null);
  const [isVideo, setIsVideo] = useState(true);
  
  const [metrics, setMetrics] = useState({
    total: 22,
    density: 'Medium',
    status: 'Active Monitoring',
    north: 5,
    south: 8,
    east: 4,
    west: 5
  });

  const [graphData, setGraphData] = useState(
    Array.from({ length: 20 }, (_, i) => ({
      time: i,
      north: Math.floor(Math.random() * 10),
      south: Math.floor(Math.random() * 10),
      east: Math.floor(Math.random() * 8),
      west: Math.floor(Math.random() * 8),
    }))
  );

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate real-time fluctuating data
      const newNorth = Math.max(0, metrics.north + Math.floor(Math.random() * 5) - 2);
      const newSouth = Math.max(0, metrics.south + Math.floor(Math.random() * 5) - 2);
      const newEast = Math.max(0, metrics.east + Math.floor(Math.random() * 4) - 2);
      const newWest = Math.max(0, metrics.west + Math.floor(Math.random() * 4) - 2);
      
      const newTotal = newNorth + newSouth + newEast + newWest;
      
      let newDensity = 'Low';
      if (newTotal > 30) newDensity = 'High';
      else if (newTotal > 15) newDensity = 'Medium';

      setMetrics({
        total: newTotal,
        density: newDensity,
        status: newTotal > 35 ? 'Congestion Warning' : 'Active Monitoring',
        north: newNorth,
        south: newSouth,
        east: newEast,
        west: newWest
      });

      setGraphData(prev => {
        const newData = [...prev.slice(1)];
        // Add new point at the end
        newData.push({
          time: prev[prev.length - 1].time + 1,
          north: newNorth,
          south: newSouth,
          east: newEast,
          west: newWest
        });
        return newData;
      });
      
    }, 2000); // UI updates every 2 seconds

    return () => clearInterval(interval);
  }, [metrics]);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (mediaSrc) {
        URL.revokeObjectURL(mediaSrc); // Cleanup old object URL
      }
      const url = URL.createObjectURL(file);
      setMediaSrc(url);
      setIsVideo(file.type.startsWith('video/'));
    }
  };

  return (
    <div className="card" style={{ gridColumn: '1 / -1', marginBottom: '24px' }}>
      <div className="flex-between" style={{ marginBottom: '20px' }}>
        <h3 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: 0 }}>
          <Camera size={20} color="var(--accent-primary)" /> Live AI Video Analyzer
        </h3>
        <div className={`pill ${metrics.density === 'High' ? 'red' : 'green'}`} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          {metrics.density === 'High' ? <AlertCircle size={14} /> : <Activity size={14} />}
          {metrics.status}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: mediaSrc ? '1.2fr 1fr' : '1fr', gap: '24px' }}>
        
        {/* Left Side: Video Player */}
        <div style={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--border-color)', background: '#000', aspectRatio: '16/9', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          
          {mediaSrc ? (
            isVideo ? (
              <video 
                src={mediaSrc} 
                autoPlay 
                loop 
                muted 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            ) : (
              <img 
                src={mediaSrc} 
                alt="Traffic Feed"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            )
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px', color: 'var(--text-secondary)' }}>
              <div style={{ background: 'var(--bg-hover-overlay)', padding: '24px', borderRadius: '50%' }}>
                <Camera size={48} opacity={0.5} />
              </div>
              <div>Upload Custom Traffic Feed to View Analytics</div>
              <button 
                onClick={() => fileInputRef.current?.click()}
                style={{
                  padding: '10px 20px',
                  background: 'var(--accent-primary)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontWeight: 600
                }}
              >
                <Upload size={16} /> Choose File
              </button>
            </div>
          )}
          
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileUpload} 
            accept="video/*, image/*" 
            style={{ display: 'none' }} 
          />

          {mediaSrc && (
            <>
              {/* Overlay Graphics to simulate AI analysis */}
              <div style={{ position: 'absolute', top: '16px', left: '16px', background: 'rgba(0,0,0,0.6)', padding: '6px 12px', borderRadius: '6px', border: '1px solid rgba(255,255,255,0.2)' }}>
                <div style={{ fontSize: '10px', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Detected Vehicles</div>
                <div style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--accent-primary)' }}>{metrics.total}</div>
              </div>
              
              <div style={{ position: 'absolute', top: '16px', right: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444', boxShadow: '0 0 8px #ef4444', animation: 'pulse 1.5s infinite' }}></div>
                <span style={{ fontSize: '12px', fontWeight: 'bold', background: 'rgba(0,0,0,0.6)', padding: '2px 6px', borderRadius: '4px' }}>LIVE REC</span>
              </div>

              {/* AI Bounding Box Overlays (simulated absolute positioned dashed boxes over the video) */}
              <div style={{ position: 'absolute', top: '40%', left: '30%', width: '15%', height: '20%', border: '2px dashed var(--accent-primary)', pointerEvents: 'none', transition: 'all 0.5s ease-in-out', transform: `translate(${metrics.north}px, ${metrics.south}px)` }}></div>
              <div style={{ position: 'absolute', top: '55%', left: '60%', width: '20%', height: '25%', border: '2px dashed var(--accent-primary)', pointerEvents: 'none', transition: 'all 0.5s ease-in-out', transform: `translate(-${metrics.east}px, -${metrics.west}px)` }}></div>
              <div style={{ position: 'absolute', top: '45%', left: '45%', width: '12%', height: '15%', border: '2px dashed var(--traffic-yellow)', pointerEvents: 'none', transition: 'all 0.5s ease-in-out', transform: `translate(${metrics.west}px, -${metrics.east}px)` }}></div>
            </>
          )}
        </div>

        {/* Right Side: Directional Graph & Metrics (Only visible when media is uploaded) */}
        {mediaSrc && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div style={{ background: 'var(--bg-card-hover)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Density Level</span>
                </div>
                <div style={{ fontSize: '18px', fontWeight: 'bold', color: metrics.density === 'High' ? 'var(--traffic-red)' : metrics.density === 'Medium' ? 'var(--traffic-yellow)' : 'var(--accent-primary)' }}>
                  {metrics.density}
                </div>
              </div>
              <div style={{ background: 'var(--bg-card-hover)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <span style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Monitored Area</span>
                  <Compass size={14} color="var(--text-muted)" />
                </div>
                <div style={{ fontSize: '18px', fontWeight: 'bold', color: 'var(--text-primary)' }}>Main & 5th St</div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px' }}>
              {['north', 'south', 'east', 'west'].map((dir, idx) => {
                const colors = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];
                return (
                  <div key={dir} style={{ background: 'var(--bg-card-hover)', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '8px', textAlign: 'center' }}>
                    <div style={{ fontSize: '10px', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>{dir}</div>
                    <div style={{ fontSize: '16px', fontWeight: 'bold', color: colors[idx] }}>{metrics[dir]}</div>
                  </div>
                );
              })}
            </div>

            <div style={{ flex: 1, minHeight: '180px', border: '1px solid var(--border-color)', borderRadius: '8px', padding: '16px 16px 0 0', background: 'var(--bg-card-hover)' }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={graphData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
                  <YAxis stroke="var(--text-secondary)" tick={{fontSize: 10}} width={30} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-color)', fontSize: '12px' }} 
                    itemStyle={{ padding: 0 }}
                  />
                  <Line type="monotone" dataKey="north" stroke="#3b82f6" strokeWidth={2} dot={false} isAnimationActive={false} />
                  <Line type="monotone" dataKey="south" stroke="#10b981" strokeWidth={2} dot={false} isAnimationActive={false} />
                  <Line type="monotone" dataKey="east" stroke="#f59e0b" strokeWidth={2} dot={false} isAnimationActive={false} />
                  <Line type="monotone" dataKey="west" stroke="#8b5cf6" strokeWidth={2} dot={false} isAnimationActive={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            
          </div>
        )}
      </div>
    </div>
  );
};

export default VideoAnalyzer;
