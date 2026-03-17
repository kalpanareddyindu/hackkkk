import React, { useEffect, useState, useRef } from 'react';

export default function CameraFeed({ intersectionId, name }) {
  const canvasRef = useRef(null);
  const [frame, setFrame] = useState(0);

  // Simulate a live feed with random moving "vehicles" (bounding boxes)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Generate some random vehicles
    const vehicles = Array(5).fill(0).map(() => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      speed: Math.random() * 2 + 0.5,
      dir: Math.random() > 0.5 ? 1 : -1,
      type: Math.random() > 0.8 ? 'truck' : 'car'
    }));

    let animationId;
    const render = () => {
      // Clear background with a static noise or dark color
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw grid lines to look like an intersection
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(canvas.width / 2, 0);
      ctx.lineTo(canvas.width / 2, canvas.height);
      ctx.moveTo(0, canvas.height / 2);
      ctx.lineTo(canvas.width, canvas.height / 2);
      ctx.stroke();

      // Draw "AI Analysis" overlay
      ctx.font = '10px monospace';
      
      vehicles.forEach(v => {
        // Move vehicle
        v.y += v.speed * v.dir;
        if (v.y > canvas.height) v.y = 0;
        if (v.y < 0) v.y = canvas.height;

        // Draw bounding box
        ctx.strokeStyle = v.type === 'truck' ? '#f59e0b' : '#3b82f6';
        ctx.lineWidth = 1.5;
        const width = v.type === 'truck' ? 30 : 20;
        const height = v.type === 'truck' ? 50 : 35;
        
        ctx.strokeRect(v.x, v.y, width, height);
        
        // Draw label
        ctx.fillStyle = v.type === 'truck' ? '#f59e0b' : '#3b82f6';
        ctx.fillText(`${v.type} ${(v.speed * 10).toFixed(1)}km/h`, v.x, v.y - 5);
      });

      // Draw Feed Metadata
      ctx.fillStyle = '#10b981';
      ctx.fillText(`REC • LIVE | CH-${intersectionId} | FPS: ${Math.floor(Math.random() * 5 + 25)}`, 10, 20);
      
      setFrame(f => f + 1);
      animationId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <div className="glass-card camera-feed-container">
      <div className="camera-header">
        <h4>{name} Cam</h4>
        <span className="live-indicator"></span>
      </div>
      <div className="canvas-wrapper">
        <canvas 
          ref={canvasRef} 
          width={300} 
          height={200} 
          className="camera-canvas"
        />
        <div className="scan-line"></div>
      </div>
    </div>
  );
}
