'use client';

import React from 'react';
import { TrendingUp, TrendingDown, Layers, CheckSquare, FileText, IndianRupee } from 'lucide-react';

interface Stat {
  label: string;
  value: string | number;
  change?: number;
  color: 'green' | 'blue' | 'amber' | 'purple';
}

interface StatsCardsProps {
  stats: Stat[];
}

const StatsCards: React.FC<StatsCardsProps> = ({ stats }) => {
  const getColorClasses = (color: string) => {
    switch (color) {
      case 'green':
        return 'border-[#68dba9]/20 text-[#68dba9] shadow-[#68dba9]/5';
      case 'blue':
        return 'border-[#7dffa2]/20 text-[#7dffa2] shadow-[#7dffa2]/5';
      case 'amber':
        return 'border-[#c0c1ff]/20 text-[#c0c1ff] shadow-[#c0c1ff]/5';
      case 'purple':
        return 'border-[#8083ff]/20 text-[#8083ff] shadow-[#8083ff]/5';
      default:
        return 'border-outline-variant/20 text-white shadow-black/5';
    }
  };

  const getIcon = (color: string) => {
    switch (color) {
      case 'green':
        return <Layers className="h-5 w-5 text-[#68dba9]" />;
      case 'blue':
        return <FileText className="h-5 w-5 text-[#7dffa2]" />;
      case 'amber':
        return <CheckSquare className="h-5 w-5 text-[#c0c1ff]" />;
      case 'purple':
        return <IndianRupee className="h-5 w-5 text-[#8083ff]" />;
      default:
        return null;
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <div 
          key={index} 
          className={`glass-card p-6 rounded-3xl border transition-all duration-300 hover:scale-[1.02] shadow-sm flex flex-col justify-between ${getColorClasses(stat.color)}`}
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-inter font-bold uppercase tracking-wider text-on-surface-variant">
              {stat.label}
            </span>
            <div className="p-2 rounded-xl bg-surface-container-high/40 border border-outline-variant/10">
              {getIcon(stat.color)}
            </div>
          </div>

          <div>
            <div className="text-3xl font-outfit font-extrabold text-white mb-2 leading-none">
              {stat.value}
            </div>
            
            {stat.change !== undefined ? (
              <div className="flex items-center text-[10px] font-inter">
                {stat.change >= 0 ? (
                  <TrendingUp className="h-3 w-3 text-[#68dba9] mr-1" />
                ) : (
                  <TrendingDown className="h-3 w-3 text-red-400 mr-1" />
                )}
                <span className={stat.change >= 0 ? 'text-[#68dba9]' : 'text-red-400'}>
                  {Math.abs(stat.change)}% from last month
                </span>
              </div>
            ) : (
              <div className="text-[10px] text-on-surface-variant font-inter uppercase tracking-widest font-semibold">
                Live Telemetry
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;