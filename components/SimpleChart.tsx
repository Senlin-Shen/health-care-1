import React from 'react';
import { TrendPoint } from '../types';

interface SimpleChartProps {
  data: TrendPoint[];
  color: string;
  height?: number;
}

const SimpleChart: React.FC<SimpleChartProps> = ({ data, color, height = 200 }) => {
  if (data.length < 2) return <div>数据不足，无法显示趋势</div>;

  const width = 600; // internal coordinate width
  const padding = 20;

  const minVal = Math.min(...data.map(d => d.value));
  const maxVal = Math.max(...data.map(d => d.value));
  const valRange = maxVal - minVal || 1; // avoid division by zero

  // Normalize points to SVG coordinates
  const points = data.map((d, i) => {
    const x = padding + (i / (data.length - 1)) * (width - 2 * padding);
    // Invert Y because SVG y=0 is top
    const y = height - padding - ((d.value - minVal) / valRange) * (height - 2 * padding);
    return { x, y, ...d };
  });

  const pathD = `M ${points.map(p => `${p.x},${p.y}`).join(' L ')}`;

  // Create area fill
  const areaD = `${pathD} L ${points[points.length-1].x},${height} L ${points[0].x},${height} Z`;

  return (
    <div className="w-full overflow-hidden">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
        <defs>
          <linearGradient id={`gradient-${color}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.2" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        
        {/* Grid lines */}
        <line x1={padding} y1={padding} x2={width-padding} y2={padding} stroke="#f1f5f9" strokeWidth="1" />
        <line x1={padding} y1={height/2} x2={width-padding} y2={height/2} stroke="#f1f5f9" strokeWidth="1" />
        <line x1={padding} y1={height-padding} x2={width-padding} y2={height-padding} stroke="#f1f5f9" strokeWidth="1" />

        {/* Area */}
        <path d={areaD} fill={`url(#gradient-${color})`} />

        {/* Line */}
        <path d={pathD} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* Dots */}
        {points.map((p, i) => (
          <g key={i} className="group">
            <circle cx={p.x} cy={p.y} r="4" fill="white" stroke={color} strokeWidth="2" />
            {/* Tooltip-ish text */}
            <text x={p.x} y={p.y - 10} textAnchor="middle" fontSize="10" className="opacity-0 group-hover:opacity-100 fill-slate-600 transition-opacity">
              {p.value}
            </text>
            <text x={p.x} y={height} dy="-5" textAnchor="middle" fontSize="10" fill="#94a3b8">
              {p.date.slice(5)}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
};

export default SimpleChart;