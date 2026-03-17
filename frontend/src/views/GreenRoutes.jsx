import React, { useState, useEffect, useRef } from 'react';
import { Leaf, Navigation, AlertTriangle, Route } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Polyline, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';

// Reusing Leaflet marker icon fix
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

// Create distinct pin colored icons
const createPinIcon = (color) => {
  return L.divIcon({
    className: 'custom-pin-icon',
    html: `<div style="background-color: ${color}; width: 14px; height: 14px; border-radius: 50%; border: 2px solid var(--bg-card); box-shadow: 0 0 10px ${color};"></div>`,
    iconSize: [14, 14],
    iconAnchor: [7, 7]
  });
};
const startIcon = createPinIcon('#3b82f6'); // Blue for Origin
const destIcon = createPinIcon('#ef4444');  // Red for Destination

// Bangalore Route Coordinates
// Route 1: Standard Congested Route (Direct Path - Outer Ring Road / Core Areas)
const redRouteCoords = [
  [12.9784, 77.6408], // Indiranagar (Origin)
  [12.9724, 77.6450],
  [12.9641, 77.6391], 
  [12.9565, 77.6366],
  [12.9461, 77.6258], // Koramangala
  [12.9345, 77.6266], // Sony World Signal
  [12.9238, 77.6250],
  [12.9176, 77.6238]  // Silk Board (Destination)
];

// Route 2: Eco-Route (Bypass / Diversion via smaller streets)
const greenRouteCoords = [
  [12.9784, 77.6408], // Indiranagar (Origin)
  [12.9790, 77.6480], 
  [12.9730, 77.6530],
  [12.9610, 77.6550], // Edge diversion
  [12.9480, 77.6500],
  [12.9360, 77.6420],
  [12.9250, 77.6350],
  [12.9176, 77.6238]  // Silk Board (Destination)
];

// Helper Component to dynamically fit map bounds to the selected route
const ChangeMapFocus = ({ coords }) => {
  const map = useMap();
  useEffect(() => {
    if (coords && coords.length > 0) {
      const bounds = L.latLngBounds(coords);
      // Adding padding so the route isn't strictly hugging the edges
      map.flyToBounds(bounds, { padding: [50, 50], duration: 1.5 });
    }
  }, [coords, map]);
  return null;
};

// Hook to handle Browser Speech Recognition
const useSpeechRecognition = (onResult) => {
  const [isListening, setIsListening] = useState(false);
  const recognitionRef = useRef(null);

  useEffect(() => {
    // Check if the browser supports Speech Recognition
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = false;
      recognitionRef.current.interimResults = false;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event) => {
        if (event.results.length > 0) {
          const transcript = event.results[0][0].transcript;
          onResult(transcript);
        }
      };

      recognitionRef.current.onend = () => {
        setIsListening(false);
      };
      
      recognitionRef.current.onerror = (event) => {
        console.error("Speech recognition error", event.error);
        setIsListening(false);
      };
    }
  }, [onResult]);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      try {
        recognitionRef.current?.start();
        setIsListening(true);
      } catch (e) {
        console.error(e);
      }
    }
  };

  return { isListening, toggleListening, supported: !!recognitionRef.current };
};

const GreenRoutes = () => {
  const [selectedRoute, setSelectedRoute] = useState('eco'); // 'standard' or 'eco'
  const [originInput, setOriginInput] = useState('Indiranagar 100ft Rd');
  const [destInput, setDestInput] = useState('Central Silk Board');
  
  const [displayOrigin, setDisplayOrigin] = useState('Indiranagar 100ft Rd');
  const [displayDest, setDisplayDest] = useState('Central Silk Board');
  const [isSearching, setIsSearching] = useState(false);
  
  const mapCenter = [12.9480, 77.6330]; // Midpoint for Bangalore routing view
  
  // Decide which route is currently active to highlight
  const activeFocusCoords = selectedRoute === 'standard' ? redRouteCoords : greenRouteCoords;

  const { 
    isListening: isListeningOrigin, 
    toggleListening: toggleOriginMic 
  } = useSpeechRecognition((transcript) => setOriginInput(transcript));

  const { 
    isListening: isListeningDest, 
    toggleListening: toggleDestMic 
  } = useSpeechRecognition((transcript) => setDestInput(transcript));

  const handleSearch = () => {
    setIsSearching(true);
    // Simulate AI network calculation load
    setTimeout(() => {
      setDisplayOrigin(originInput || 'Unknown Origin');
      setDisplayDest(destInput || 'Unknown Destination');
      setIsSearching(false);
    }, 1200);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', height: '100%' }}>
      <div className="flex-between">
        <div>
          <h2 style={{ fontSize: '20px', fontWeight: 600, margin: 0 }}>Green Route AI Optimizer</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '14px', marginTop: '4px' }}>
            Pollution-aware routing suggesting less congested, low-emission paths.
          </p>
        </div>
        <div className="pill green" style={{ padding: '8px 16px', background: 'rgba(16, 185, 129, 0.1)', color: 'var(--traffic-green)', border: '1px solid rgba(16, 185, 129, 0.3)' }}>
          <Leaf size={16} /> 32% Average City Emissions Reduced
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: '24px', flex: 1, minHeight: '500px' }}>
        
        {/* Left: Interactive Map Viewer */}
        <div className="card" style={{ padding: 0, overflow: 'hidden', position: 'relative', display: 'flex', flexDirection: 'column' }}>
          
          {/* Floating Search overlay */}
          <div style={{ position: 'absolute', top: '24px', left: '24px', zIndex: 1000, display: 'flex', flexDirection: 'column', gap: '12px', background: 'var(--bg-glass)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-color)', backdropFilter: 'blur(10px)', width: '320px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }}>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              
              {/* Origin Input */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'var(--bg-hover-overlay)', padding: '8px 12px', borderRadius: '8px', border: isListeningOrigin ? '1px solid var(--traffic-red)' : '1px solid var(--border-color)', transition: 'border 0.2s' }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#3b82f6', flexShrink: 0 }}></div> 
                <input 
                  type="text" 
                  value={originInput}
                  onChange={(e) => setOriginInput(e.target.value)}
                  placeholder={isListeningOrigin ? "Listening..." : "Enter Origin..."}
                  style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', fontSize: '14px', outline: 'none', width: '100%' }}
                />
              </div>
              
              {/* Destination Input */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', background: 'var(--bg-hover-overlay)', padding: '8px 12px', borderRadius: '8px', border: isListeningDest ? '1px solid var(--traffic-red)' : '1px solid var(--border-color)', transition: 'border 0.2s' }}>
                <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ef4444', flexShrink: 0 }}></div> 
                <input 
                  type="text" 
                  value={destInput}
                  onChange={(e) => setDestInput(e.target.value)}
                  placeholder={isListeningDest ? "Listening..." : "Enter Destination..."}
                  style={{ background: 'transparent', border: 'none', color: 'var(--text-primary)', fontSize: '14px', outline: 'none', width: '100%' }}
                />
              </div>
            </div>

            <button 
              onClick={handleSearch}
              disabled={isSearching}
              style={{ width: '100%', padding: '10px', background: 'var(--accent-primary)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: isSearching ? 'not-allowed' : 'pointer', opacity: isSearching ? 0.7 : 1, transition: 'all 0.2s', marginTop: '4px' }}
            >
              {isSearching ? 'Calculating Routes...' : 'Optimize Routes'}
            </button>
          </div>

          <div style={{height: '100%', position: 'relative', width: '100%', zIndex: 0}}>
             <MapContainer center={mapCenter} zoom={13} style={{ height: '100%', width: '100%', borderRadius: '8px' }}>
              <TileLayer
                attribution='&copy; OpenStreetMap'
                url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
              />
              
              <ChangeMapFocus coords={activeFocusCoords} />

              {/* Origin and Destination Markers mapped to Display State */}
              <Marker position={redRouteCoords[0]} icon={startIcon}>
                <Popup className="custom-popup"><div style={{color:'black', fontWeight:'bold'}}>{displayOrigin} (Origin)</div></Popup>
              </Marker>
              <Marker position={redRouteCoords[redRouteCoords.length-1]} icon={destIcon}>
                 <Popup className="custom-popup"><div style={{color:'black', fontWeight:'bold'}}>{displayDest} (Destination)</div></Popup>
              </Marker>

              {/* Red Route (Standard) */}
              <Polyline 
                positions={redRouteCoords} 
                pathOptions={{ 
                  color: '#ef4444', 
                  weight: selectedRoute === 'standard' ? 8 : 4,
                  opacity: selectedRoute === 'standard' ? 0.9 : 0.4
                }} 
              />
              
              {/* Highlight Red route congestion points if it's selected */}
              {selectedRoute === 'standard' && (
                 <Marker position={redRouteCoords[Math.floor(redRouteCoords.length/2)]} icon={L.divIcon({className: 'blinking-dot', html: '<div style="background: var(--traffic-red); color: white; padding: 4px 8px; border-radius: 4px; font-weight: bold; font-size: 11px; white-space: nowrap; transform: translate(-50%, -150%);">Heavy Traffic</div>'})} />
              )}

              {/* Green Route (Eco / Clear) */}
              <Polyline 
                positions={greenRouteCoords} 
                pathOptions={{ 
                  color: '#10b981', 
                  weight: selectedRoute === 'eco' ? 8 : 4,
                  opacity: selectedRoute === 'eco' ? 1.0 : 0.4,
                  dashArray: selectedRoute === 'eco' ? '12, 12' : 'none',
                  className: selectedRoute === 'eco' ? 'animated-path' : ''
                }} 
              />
              
              {selectedRoute === 'eco' && (
                 <Marker position={greenRouteCoords[Math.floor(greenRouteCoords.length/2)]} icon={L.divIcon({className: 'blinking-dot', html: '<div style="background: var(--traffic-green); color: white; padding: 4px 8px; border-radius: 4px; font-weight: bold; font-size: 11px; white-space: nowrap; transform: translate(-50%, -150%);">Clear Route</div>'})} />
              )}
             </MapContainer>
          </div>
        </div>

        {/* Right: Route Selectors */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          
           {/* Option 1: Standard AI Prediction */}
           <div 
            onClick={() => setSelectedRoute('standard')}
            className="card" 
            style={{ 
              cursor: 'pointer',
              border: selectedRoute === 'standard' ? '2px solid #ef4444' : '1px solid var(--border-color)',
              background: selectedRoute === 'standard' ? 'rgba(239, 68, 68, 0.05)' : 'var(--bg-card)',
              transition: 'all 0.2s ease'
            }}
          >
            <div className="flex-between" style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Route color={selectedRoute === 'standard' ? '#ef4444' : 'var(--text-secondary)'} />
                <h3 style={{ margin: 0, fontSize: '16px' }}>Standard Outer Ring Route</h3>
              </div>
              <span style={{ fontSize: '20px', fontWeight: 700, color: 'var(--text-primary)' }}>58 min</span>
            </div>
            
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              Direct Bangalore route crossing towards {displayDest}.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '13px' }}>
              <div style={{ background: 'var(--bg-hover-overlay)', padding: '12px', borderRadius: '8px' }}>
                <div style={{ color: 'var(--text-muted)', marginBottom: '4px' }}>Vehicle Density</div>
                <div style={{ color: '#ef4444', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}><AlertTriangle size={14} /> Critical Traffic</div>
              </div>
              <div style={{ background: 'var(--bg-hover-overlay)', padding: '12px', borderRadius: '8px' }}>
                <div style={{ color: 'var(--text-muted)', marginBottom: '4px' }}>Est. Emissions</div>
                <div style={{ color: '#ef4444', fontWeight: 600 }}>1250g CO₂</div>
              </div>
            </div>
          </div>

          {/* Option 2: AI Eco IoT Routing */}
          <div 
            onClick={() => setSelectedRoute('eco')}
            className="card" 
            style={{ 
              cursor: 'pointer',
              border: selectedRoute === 'eco' ? '2px solid #10b981' : '1px solid var(--border-color)',
              background: selectedRoute === 'eco' ? 'rgba(16, 185, 129, 0.05)' : 'var(--bg-card)',
              transition: 'all 0.2s ease'
            }}
          >
            <div className="flex-between" style={{ marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <Leaf color={selectedRoute === 'eco' ? '#10b981' : 'var(--text-secondary)'} />
                <h3 style={{ margin: 0, fontSize: '16px' }}>IoT Eco-Diversion</h3>
              </div>
              <span style={{ fontSize: '20px', fontWeight: 700, color: 'var(--text-primary)' }}>42 min</span>
            </div>
            
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '16px' }}>
              AI suggested intelligent diversion avoiding prime congestion density to reach {displayDest}.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '13px' }}>
              <div style={{ background: 'var(--bg-hover-overlay)', padding: '12px', borderRadius: '8px' }}>
                <div style={{ color: 'var(--text-muted)', marginBottom: '4px' }}>Vehicle Density</div>
                <div style={{ color: '#10b981', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>Flowing / Clear</div>
              </div>
              <div style={{ background: 'var(--bg-hover-overlay)', padding: '12px', borderRadius: '8px' }}>
                <div style={{ color: 'var(--text-muted)', marginBottom: '4px' }}>Est. Emissions</div>
                <div style={{ color: '#10b981', fontWeight: 600 }}>820g CO₂ <span style={{fontSize:'11px', background: 'rgba(16,185,129,0.2)', padding:'2px 4px', borderRadius:'4px'}}>-34%</span></div>
              </div>
            </div>
          </div>

          {/* Navigation Prompt */}
          <button style={{ 
            marginTop: 'auto',
            width: '100%', 
            padding: '16px', 
            background: selectedRoute === 'eco' ? 'var(--accent-primary)' : 'var(--traffic-red)',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontSize: '16px',
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            cursor: 'pointer',
            transition: 'background 0.2s ease'
          }}>
            <Navigation size={20} /> 
            {selectedRoute === 'eco' ? 'Navigate via Clear Route (42m)' : 'Navigate via Congested Route (58m)'}
          </button>
        </div>

      </div>
      
      {/* Required CSS animation injected locally for the dash effect */}
      <style>{`
        .animated-path {
          animation: dash 20s linear infinite;
        }
        @keyframes dash {
          to { stroke-dashoffset: -1000; }
        }
      `}</style>
    </div>
  );
};

export default GreenRoutes;
