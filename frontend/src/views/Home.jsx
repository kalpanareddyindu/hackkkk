import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Activity, Cpu } from 'lucide-react';

const Home = () => {
  return (
    <div style={{
      position: 'relative',
      height: '100%',
      width: '100%',
      // High quality dusk highway image
      backgroundImage: 'url("https://images.unsplash.com/photo-1449844908441-8829872d2607?auto=format&fit=crop&q=80&w=2000")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      color: 'white'
    }}>
      {/* Dark tint overlay for text readability */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(11, 16, 30, 0.75)' }}></div>
      
      <div style={{ position: 'relative', zIndex: 1, maxWidth: '800px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
         <div className="pill green" style={{ padding: '8px 16px', background: 'rgba(0, 209, 154, 0.2)' }}>
           <Activity size={16} /> AI-Powered Urban Mobility
         </div>
         
         <h1 style={{ fontSize: '64px', fontWeight: 800, margin: 0, lineHeight: 1.1 }}>
           Smart Traffic <br /> <span style={{ color: 'var(--accent-primary)' }}>Optimization System</span>
         </h1>
         
         <p style={{ fontSize: '18px', color: '#cbd5e1', maxWidth: '600px', lineHeight: 1.6 }}>
           Real-time computer vision and IoT sensor fusion to predict congestion, reduce emissions, and automatically clear paths for emergency response vehicles.
         </p>
         
         <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
           <Link to="/dashboard" style={{ 
             textDecoration: 'none', 
             background: 'var(--accent-primary)', 
             color: 'white', 
             padding: '16px 32px', 
             borderRadius: '8px', 
             fontWeight: 600, 
             fontSize: '16px', 
             display: 'flex', 
             alignItems: 'center', 
             gap: '8px', 
             boxShadow: '0 4px 14px rgba(0, 209, 154, 0.4)',
             transition: 'transform 0.2s ease, box-shadow 0.2s ease' 
           }}>
             Open Dashboard <ArrowRight size={18} />
           </Link>
           <Link to="/live-traffic" style={{ 
             textDecoration: 'none', 
             background: 'rgba(255,255,255,0.1)', 
             border: '1px solid rgba(255,255,255,0.2)', 
             color: 'white', 
             padding: '16px 32px', 
             borderRadius: '8px', 
             fontWeight: 600, 
             fontSize: '16px', 
             display: 'flex', 
             alignItems: 'center', 
             gap: '8px', 
             backdropFilter: 'blur(10px)',
             transition: 'background 0.2s ease'
           }}>
             <Cpu size={18} /> View Live Traffic AI
           </Link>
         </div>
      </div>
    </div>
  );
};

export default Home;
