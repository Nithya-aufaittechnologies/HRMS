import React from 'react';
import { motion } from 'framer-motion';

interface ChartData {
  month: string;
  exits: number; // series A
  interviews: number; // series B
}

interface ChartProps {
  data: ChartData[];
  title: string;
  seriesNames?: [string, string];
}

const Chart: React.FC<ChartProps> = ({ data, title, seriesNames = ['Exits', 'Interviews'] }) => {
  const maxValue = Math.max(1, ...data.map(d => Math.max(d.exits, d.interviews)));
  const width = 520;
  const height = 180;
  const padding = 24;
  const innerW = width - padding * 2;
  const innerH = height - padding * 2;
  const xStep = innerW / Math.max(1, data.length - 1);

  const areaPath = (key: 'exits' | 'interviews') => {
    if (data.length === 0) return '';
    const points = data.map((d, i) => {
      const x = padding + i * xStep;
      const y = padding + innerH - (d[key] / maxValue) * innerH;
      return `${x},${y}`;
    });
    const top = `M ${points[0]} L ${points.slice(1).join(' L ')}`;
    const lastX = padding + (data.length - 1) * xStep;
    const bottom = `L ${lastX},${padding + innerH} L ${padding},${padding + innerH} Z`;
    return `${top} ${bottom}`;
  };

  const linePath = (key: 'exits' | 'interviews') => {
    if (data.length === 0) return '';
    const points = data.map((d, i) => {
      const x = padding + i * xStep;
      const y = padding + innerH - (d[key] / maxValue) * innerH;
      return `${x},${y}`;
    });
    return `M ${points[0]} L ${points.slice(1).join(' L ')}`;
  };

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
        <div className="flex items-center space-x-4 text-sm">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
            <span className="text-gray-600">{seriesNames[0]}</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-pink-500 rounded-full"></div>
            <span className="text-gray-600">{seriesNames[1]}</span>
          </div>
        </div>
      </div>
      
      <div className="h-48">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-full">
          <defs>
            <linearGradient id="gradA" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="gradB" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ec4899" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#ec4899" stopOpacity="0.05" />
            </linearGradient>
          </defs>

          {/* grid lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((t, i) => (
            <line key={i} x1={padding} x2={padding + innerW} y1={padding + t * innerH} y2={padding + t * innerH} stroke="#e5e7eb" strokeDasharray="4 4" />
          ))}

          {/* areas */}
          <motion.path d={areaPath('exits')} fill="url(#gradA)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} />
          <motion.path d={areaPath('interviews')} fill="url(#gradB)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} />

          {/* lines */}
          <motion.path d={linePath('exits')} fill="none" stroke="#8b5cf6" strokeWidth={2} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1 }} />
          <motion.path d={linePath('interviews')} fill="none" stroke="#ec4899" strokeWidth={2} initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.1 }} />

          {/* x labels */}
          {data.map((d, i) => (
            <text key={d.month} x={padding + i * xStep} y={height - 4} fontSize="10" textAnchor="middle" fill="#6b7280">{d.month}</text>
          ))}
        </svg>
      </div>
      
      {/* axis */}
      <div className="flex justify-between text-xs text-gray-400 mt-2">
        <span>0</span>
        <span>{Math.round(maxValue * 0.25)}</span>
        <span>{Math.round(maxValue * 0.5)}</span>
        <span>{Math.round(maxValue * 0.75)}</span>
        <span>{maxValue}</span>
      </div>
    </div>
  );
};

export default Chart;
