import React from 'react';
import { Trophy, Globe2 } from 'lucide-react';

export default function Leaderboard({ data }) {
  return (
    <div className="glass-card p-6 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-bold flex items-center gap-2">
          <Trophy className="w-5 h-5 text-alertYellow" />
          Cleanest Cities
        </h2>
        <div className="flex gap-2">
          <span className="cursor-pointer text-xs px-2 py-1 bg-white/10 rounded font-medium text-white">Global</span>
          <span className="cursor-pointer text-xs px-2 py-1 rounded text-gray-400 hover:text-white transition-colors">India</span>
        </div>
      </div>

      <div className="space-y-3 mb-6">
        {data.cities.map((city, idx) => (
          <div key={idx} className="flex items-center justify-between bg-black/20 p-2.5 rounded-lg border border-white/5 hover:border-white/20 transition-colors">
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-gray-500 w-4">{idx + 1}</span>
              <span className="font-medium text-sm">{city.name}</span>
              <span className="text-[10px] bg-white/10 px-1.5 py-0.5 rounded text-gray-400">{city.country}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-neonGreen">{city.aqi} AQI</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-auto pt-4 border-t border-glassBorder">
        <h3 className="text-xs text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-2">
          <Globe2 className="w-3.5 h-3.5" />
          Your Green Activity
        </h3>
        
        {/* GitHub style activity grid */}
        <div className="flex flex-wrap gap-1.5 justify-center">
          {data.userActivity.map((level, i) => {
            let color = "bg-white/5";
            if (level === 1) color = "bg-neonGreen/30";
            if (level === 2) color = "bg-neonGreen/60";
            if (level === 3) color = "bg-neonGreen text-glow";
            
            return (
              <div 
                key={i} 
                className={`w-3 h-3 rounded-sm ${color} border border-black/20`}
                title={`Activity Level ${level}`}
              />
            );
          })}
        </div>
        <div className="flex justify-between mt-2 px-2 text-[10px] text-gray-500 uppercase">
          <span>Less active</span>
          <span>More active</span>
        </div>
      </div>
    </div>
  );
}
