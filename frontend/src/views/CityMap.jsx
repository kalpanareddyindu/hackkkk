import React, { useState, useEffect } from 'react';
import { Activity, Zap, Server, ShieldCheck, Database, Cpu, Radio, Hash } from 'lucide-react';

const CityMap = () => {
  const [pulse, setPulse] = useState(false);
  const [activeNode, setActiveNode] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setPulse(prev => !prev);
      // Randomly highlight a node to simulate data traffic
      setActiveNode(Math.floor(Math.random() * 5));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const nodes = [
    { id: 0, cx: "300", cy: "200", label: "Central Hub", status: "optimal", detail: "CORE_01" },
    { id: 1, cx: "550", cy: "150", label: "North Grid", status: "warning", detail: "PWR_09" },
    { id: 2, cx: "180", cy: "420", label: "Sector 7G", status: "optimal", detail: "SUB_04" },
    { id: 3, cx: "480", cy: "450", label: "East Terminal", status: "critical", detail: "TRN_22" },
    { id: 4, cx: "750", cy: "300", label: "Data Core", status: "optimal", detail: "DB_01" }
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'optimal': return '#00d19a'; // Neon Green
      case 'warning': return '#f59e0b'; // Amber
      case 'critical': return '#ef4444'; // Red
      default: return '#00d19a';
    }
  };

  return (
    <div className="dark-theme" style={{ display: 'flex', flexDirection: 'column', height: '100%', margin: '-24px -32px', padding: '24px 32px', backgroundColor: '#050505', backgroundImage: 'radial-gradient(circle at center, #0f172a 0%, #000000 100%)', color: '#fff', overflow: 'hidden' }}>
      
      {/* Header */}
      <div className="flex-between" style={{marginBottom: '24px', position: 'relative', zIndex: 10}}>
         <div>
           <h2 style={{fontSize: '28px', fontWeight: 300, margin: 0, letterSpacing: '1px'}}>City <span style={{fontWeight: 700}}>Digital Twin</span></h2>
         </div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '24px', flex: 1 }}>
        
        {/* Left Stats Panel - Futuristic Glassmorphism */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', zIndex: 10 }}>
          
          <div style={{ background: 'rgba(15, 23, 42, 0.4)', border: '1px solid #1e293b', borderRadius: '8px', padding: '20px', backdropFilter: 'blur(10px)', boxShadow: 'inset 0 0 20px rgba(0,0,0,0.5)' }}>
             <h3 style={{ fontSize: '12px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
               <Zap size={14} color="#f59e0b" /> Power Grid Load
             </h3>
             <div style={{ fontSize: '42px', fontWeight: 200, color: '#fff', lineHeight: 1, fontFamily: 'monospace' }}>
               84<span style={{ fontSize: '20px', color: '#475569' }}>MW</span>
             </div>
             <div style={{ width: '100%', height: '2px', background: '#0f172a', marginTop: '16px', overflow: 'hidden' }}>
                <div style={{ width: '75%', height: '100%', background: 'linear-gradient(90deg, #f59e0b, #ef4444)' }}></div>
             </div>
          </div>

          <div style={{ background: 'rgba(15, 23, 42, 0.4)', border: '1px solid #1e293b', borderRadius: '8px', padding: '20px', backdropFilter: 'blur(10px)', boxShadow: 'inset 0 0 20px rgba(0,0,0,0.5)' }}>
             <h3 style={{ fontSize: '12px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
               <Activity size={14} color="#0ea5e9" /> Traffic Network
             </h3>
             <div style={{ fontSize: '28px', fontWeight: 300, color: '#0ea5e9', lineHeight: 1, textTransform: 'uppercase', letterSpacing: '2px' }}>
               Optimal
             </div>
             <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '16px', fontSize: '12px', color: '#475569', fontFamily: 'monospace' }}>
               <span>Active Vehicles</span>
               <span style={{ color: '#fff' }}>12,405</span>
             </div>
          </div>
          
          <div style={{ background: 'rgba(15, 23, 42, 0.4)', border: '1px solid #1e293b', borderRadius: '8px', padding: '20px', backdropFilter: 'blur(10px)', flex: 1, boxShadow: 'inset 0 0 20px rgba(0,0,0,0.5)' }}>
             <h3 style={{ fontSize: '12px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
               <Database size={14} color="#a855f7" /> Node Status
             </h3>
             
             <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
               {nodes.map(node => (
                 <div key={node.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 12px', background: activeNode === node.id ? 'rgba(255,255,255,0.05)' : 'transparent', border: '1px solid', borderColor: activeNode === node.id ? '#1e293b' : 'transparent', borderRadius: '4px', transition: 'all 0.3s' }}>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: getStatusColor(node.status), boxShadow: `0 0 8px ${getStatusColor(node.status)}` }}></div>
                      <span style={{ fontSize: '13px', color: activeNode === node.id ? '#fff' : '#94a3b8', fontFamily: 'monospace' }}>{node.label}</span>
                   </div>
                   <Hash size={12} color={activeNode === node.id ? "#94a3b8" : "#334155"} />
                 </div>
               ))}
             </div>
          </div>

        </div>

        {/* Right Main Isometric SVG Container */}
        <div style={{ position: 'relative', background: '#020617', border: '1px solid #1e293b', borderRadius: '8px', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'inset 0 0 50px rgba(0,0,0,0.8)' }}>
          
          {/* 3D Grid Background Effect */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundImage: 'linear-gradient(#0f172a 1px, transparent 1px), linear-gradient(90deg, #0f172a 1px, transparent 1px)', backgroundSize: '50px 50px', opacity: 0.3, transform: 'perspective(1000px) rotateX(60deg) translateY(-200px) scale(2.5)', transformOrigin: 'top center' }}></div>

          <svg width="100%" height="100%" viewBox="0 0 1000 600" style={{ zIndex: 5, filter: 'drop-shadow(0 0 15px rgba(0, 209, 154, 0.1))' }}>
            
            <defs>
              <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#334155" />
                <stop offset="100%" stopColor="#0f172a" />
              </linearGradient>
            </defs>

            {/* Static Connection Lines */}
            <g stroke="url(#lineGrad)" strokeWidth="2" fill="none" opacity="0.6">
               <path d="M 300 200 L 550 150" />
               <path d="M 300 200 L 180 420" />
               <path d="M 300 200 L 480 450" />
               <path d="M 550 150 L 750 300" />
               <path d="M 480 450 L 750 300" />
               <path d="M 300 200 L 750 300" /> 
            </g>

            {/* Dynamic Animated Data Flows over the lines */}
            <g stroke="#00d19a" strokeWidth="2" fill="none" className="data-flow-anim" opacity="0.8">
               {/* Only show animated flow on specific lines to look like routing */}
               <path d="M 550 150 L 300 200" strokeDasharray="5,25" />
               <path d="M 180 420 L 300 200" strokeDasharray="5,25" />
               <path d="M 300 200 L 750 300" strokeDasharray="10,30" stroke="#0ea5e9" />
            </g>

            {/* Warning/Critical Flows */}
            <g stroke="#ef4444" strokeWidth="2" fill="none" className="data-flow-anim-fast" opacity="0.8">
               <path d="M 480 450 L 300 200" strokeDasharray="8,20" />
            </g>

            {/* Render Nodes */}
            {nodes.map((node) => (
              <g key={`node-${node.id}`}>
                
                {/* Outer Radar Pulse */}
                <circle cx={node.cx} cy={node.cy} r={activeNode === node.id ? "60" : "40"} fill="none" stroke={getStatusColor(node.status)} strokeWidth="1" opacity={activeNode === node.id ? "0.4" : "0.1"} className={activeNode === node.id ? 'svg-pulse-slow' : ''} />
                <circle cx={node.cx} cy={node.cy} r="30" fill="none" stroke={getStatusColor(node.status)} strokeWidth="1" opacity="0.2" />

                {/* Main Node Body */}
                <circle cx={node.cx} cy={node.cy} r="12" fill="#020617" stroke={getStatusColor(node.status)} strokeWidth="2" />
                
                {/* Glowing Core */}
                <circle cx={node.cx} cy={node.cy} r="4" fill={getStatusColor(node.status)} />
                
                {/* Data Tags */}
                <text x={node.cx} y={parseInt(node.cy) - 50} fill="#fff" fontSize="14" textAnchor="middle" letterSpacing="2" fontFamily="monospace">{node.label}</text>
                <text x={node.cx} y={parseInt(node.cy) - 35} fill={getStatusColor(node.status)} fontSize="10" textAnchor="middle" opacity="0.9" fontFamily="monospace">{node.detail}</text>
                
                {/* Cybernetic details */}
                <path d={`M ${parseInt(node.cx) + 15} ${parseInt(node.cy) - 15} L ${parseInt(node.cx) + 30} ${parseInt(node.cy) - 30} L ${parseInt(node.cx) + 70} ${parseInt(node.cy) - 30}`} fill="none" stroke="#334155" strokeWidth="1" opacity="0.8"/>
                <text x={parseInt(node.cx) + 75} y={parseInt(node.cy) - 27} fill="#475569" fontSize="10" fontFamily="monospace">COORD:{node.cx}:{node.cy}</text>
              </g>
            ))}
          </svg>

          {/* CRT Scanline Overlay */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))', backgroundSize: '100% 4px, 6px 100%', pointerEvents: 'none', zIndex: 15 }}></div>
          
          {/* Vertical Scanner bar */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '100%', background: 'linear-gradient(to bottom, transparent, rgba(0, 209, 154, 0.05), transparent)', animation: 'scan 6s linear infinite', zIndex: 20, pointerEvents: 'none' }}></div>
        </div>

      </div>

      {/* Footer System Status */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '24px', position: 'relative', zIndex: 10 }}>
         <div style={{ color: '#00d19a', fontSize: '12px', letterSpacing: '2px', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '8px' }}>
           <Radio size={14} className={pulse ? "svg-pulse" : ""} /> Live Synced
         </div>
         <div style={{ display: 'flex', gap: '16px' }}>
            <div style={{ background: 'rgba(0,0,0,0.5)', border: '1px solid #1e293b', padding: '8px 16px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Server size={16} color="#64748b" /> <span style={{ fontSize: '14px', color: '#cbd5e1' }}>System Integrity: 98.4%</span>
            </div>
            <div style={{ background: 'rgba(0, 209, 154, 0.1)', border: '1px solid rgba(0, 209, 154, 0.3)', padding: '8px 16px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldCheck size={16} color="#00d19a" /> <span style={{ fontSize: '14px', color: '#00d19a' }}>AI Secure</span>
            </div>
         </div>
      </div>

      <style>{`
        @keyframes scan {
          0% { transform: translateY(-100%); }
          100% { transform: translateY(100%); }
        }
        @keyframes pulse {
          0% { opacity: 1; }
          50% { opacity: 0.5; }
          100% { opacity: 1; }
        }
        .svg-pulse {
          animation: pulse 1s infinite;
        }
        .svg-pulse-slow {
          animation: pulse 2s infinite;
        }
        .data-flow-anim {
          stroke-dashoffset: 100;
          animation: flow 4s linear infinite;
        }
        .data-flow-anim-fast {
          stroke-dashoffset: 100;
          animation: flow 1.5s linear infinite;
        }
        @keyframes flow {
          to { stroke-dashoffset: 0; }
        }
      `}</style>
    </div>
  );
};

export default CityMap;
