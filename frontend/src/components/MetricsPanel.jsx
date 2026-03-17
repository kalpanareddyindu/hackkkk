import React from 'react';

export default function MetricsPanel({ globalMetrics }) {
  const metrics = [
    { label: 'Active Intersections', value: globalMetrics.activeIntersections, unit: '' },
    { label: 'Total Vehicles', value: globalMetrics.totalVehicles, unit: '' },
    { label: 'Avg Wait Time', value: globalMetrics.avgWaitTime, unit: 's' },
    { label: 'Avg Congestion', value: `${globalMetrics.avgCongestion}`, unit: '%' },
  ];

  return (
    <div className="metrics-panel">
      {metrics.map((m, idx) => (
        <div key={idx} className="glass-card metric-card">
          <div className="metric-label">{m.label}</div>
          <div className="metric-value">
            {m.value}
            {m.unit && <span className="metric-unit">{m.unit}</span>}
          </div>
        </div>
      ))}
    </div>
  );
}
