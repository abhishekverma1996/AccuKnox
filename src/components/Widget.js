import React from 'react';

const DonutChart = ({ segments = [] }) => {
  const total = segments.reduce((sum, seg) => sum + seg.value, 0) || 1;
  let offset = 0;
  
  return (
    <svg width="120" height="120" viewBox="0 0 42 42">
      {segments.map((seg, i) => {
        const p = (seg.value / total) * 100;
        const circle = (
          <circle
            key={i}
            r="16"
            cx="21"
            cy="21"
            fill="transparent"
            stroke={seg.color}
            strokeWidth="6"
            strokeDasharray={`${p} ${100 - p}`}
            strokeDashoffset={offset}
          />
        );
        offset -= p;
        return circle;
      })}
      <circle r="10" cx="21" cy="21" fill="#fff" />
    </svg>
  );
};

const StackedBarChart = ({ parts = [] }) => {
  const total = parts.reduce((sum, part) => sum + part.value, 0) || 1;
  let x = 0;
  
  return (
    <svg width="100%" height="16" viewBox="0 0 100 16">
      {parts.map((part, i) => {
        const w = (part.value / total) * 100;
        const rect = <rect key={i} x={x} y={0} width={w} height="16" fill={part.color} />;
        x += w;
        return rect;
      })}
    </svg>
  );
};

const Widget = ({ widget, onDelete }) => {
return (
<div className="card span-4">
<button className="delete-btn" onClick={onDelete}>❌</button>
<h4 style={{ margin: 0, fontSize: 14 }}>{widget.name}</h4>
<p style={{ marginTop: 6, fontSize: 12, color: '#6b7280' }}>{widget.text}</p>
{widget.chart?.type === 'donut' && (
  <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8 }}>
    <DonutChart segments={widget.chart.segments} />
    <div style={{ fontSize: 11, color: '#6b7280' }}>
      {widget.chart.segments.map((s, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
          <span style={{ width: 10, height: 10, background: s.color, display: 'inline-block', borderRadius: 2 }} />
          <span>{s.label} ({s.value})</span>
        </div>
      ))}
    </div>
  </div>
)}
{widget.chart?.type === 'stacked' && (
  <div style={{ marginTop: 10 }}>
    <StackedBarChart parts={widget.chart.parts} />
    <div style={{ display: 'flex', gap: 10, marginTop: 6, fontSize: 11, color: '#6b7280' }}>
      {widget.chart.parts.map((p, i) => (
        <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 10, height: 10, background: p.color, display: 'inline-block', borderRadius: 2 }} />
          {p.label} ({p.value})
        </span>
      ))}
    </div>
  </div>
)}
</div>
);
};

export default Widget;