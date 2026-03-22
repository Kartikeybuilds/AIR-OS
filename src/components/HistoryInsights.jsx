import React from 'react';
import { Activity, TrendingDown, TrendingUp } from 'lucide-react';

export default function HistoryInsights({ historyData }) {
  const [past, current] = historyData;
  const isImproving = current.aqiAvg < past.aqiAvg;
  
  return (
    <div className="glass-card p-6 h-full flex flex-col justify-between">
      <div>
        <h2 className="text-lg font-bold flex items-center gap-2 mb-6">
          <Activity className="w-5 h-5 text-neonGreen" />
          History & AI Insights
        </h2>

        <div className="flex items-end gap-6 mb-6">
          <div className="flex flex-col gap-2 flex-1">
            <span className="text-xs text-gray-400 uppercase tracking-widest">{past.label}</span>
            <div className="h-16 bg-white/5 rounded-t-lg relative flex items-end justify-center pb-2 border-b-2 border-gray-600">
              <span className="text-lg font-bold text-gray-400">{past.aqiAvg}</span>
            </div>
          </div>
          
          <div className="flex flex-col gap-2 flex-1">
            <span className="text-xs text-neonBlue uppercase tracking-widest font-bold">{current.label}</span>
            <div className={`h-24 rounded-t-lg relative flex items-end justify-center pb-2 border-b-2 ${isImproving ? 'bg-neonGreen/20 border-neonGreen' : 'bg-alertYellow/20 border-alertYellow'}`}>
              <span className={`text-xl font-bold ${isImproving ? 'text-neonGreen' : 'text-alertYellow'} text-glow`}>{current.aqiAvg}</span>
            </div>
          </div>
        </div>
      </div>

      <div className={`mt-auto p-4 rounded-xl border ${isImproving ? 'bg-neonGreen/10 border-neonGreen/30' : 'bg-alertYellow/10 border-alertYellow/30'}`}>
        <div className="flex items-start gap-3">
          {isImproving ? <TrendingDown className="w-5 h-5 text-neonGreen shrink-0" /> : <TrendingUp className="w-5 h-5 text-alertYellow shrink-0" />}
          <div>
            <h4 className={`text-sm font-bold mb-1 ${isImproving ? 'text-neonGreen' : 'text-alertYellow'}`}>
              {isImproving ? "Air quality improving!" : "Your area was cleaner before."}
            </h4>
            <p className="text-xs text-gray-300">
              {isImproving 
                ? "Excellent progress! The monthly average has dropped significantly. Thanks for doing your part."
                : "Pollution levels are up 31% compared to last month. Increased local emissions are the primary cause."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
