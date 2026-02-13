import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatsCardProps {
  label: string;
  value: string | number;
  unit?: string;
  icon: LucideIcon;
  trend?: 'up' | 'down' | 'neutral';
  colorClass: string;
  subtext?: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ label, value, unit, icon: Icon, colorClass, subtext }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 hover:shadow-md transition-shadow duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className={`p-3 rounded-lg ${colorClass} bg-opacity-10`}>
          <Icon className={`w-6 h-6 ${colorClass.replace('bg-', 'text-')}`} />
        </div>
        {subtext && (
          <span className="text-xs font-medium px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
            {subtext}
          </span>
        )}
      </div>
      <div>
        <p className="text-sm font-medium text-slate-500 mb-1">{label}</p>
        <div className="flex items-baseline">
          <h3 className="text-3xl font-bold text-slate-800">{value}</h3>
          {unit && <span className="ml-1 text-sm text-slate-500 font-medium">{unit}</span>}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;