
import React from 'react';
import { StatItem } from '../types';

interface StatsProps {
  data: StatItem[];
}

const Stats: React.FC<StatsProps> = ({ data }) => {
  return (
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-12">
        {data.map((stat, idx) => (
          <div key={idx} className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl ${stat.color}`}>
              <i className={`fas ${stat.icon}`}></i>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-gray-500 font-medium">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stats;
