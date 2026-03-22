import React from 'react';
import { Factory, Wind, Car, HelpCircle, Share2 } from 'lucide-react';

export default function PollutionCauses({ causes }) {
  const iconMap = {
    car: <Car className="w-5 h-5 text-neonBlue" />,
    wind: <Wind className="w-5 h-5 text-alertYellow" />,
    factory: <Factory className="w-5 h-5 text-neonPurple" />,
    "cloud-fog": <Share2 className="w-5 h-5 text-gray-400" />
  };

  return (
    <div className="glass-card p-6 h-full">
      <h2 className="text-lg font-bold flex items-center gap-2 mb-6">
        <HelpCircle className="w-5 h-5 text-gray-400" />
        Why Pollution?
      </h2>

      <div className="space-y-4">
        {causes.map((cause, idx) => (
          <div key={idx} className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
              {iconMap[cause.icon] || <HelpCircle className="w-5 h-5 text-gray-400" />}
            </div>
            <div className="flex-1">
              <div className="flex justify-between items-end mb-1">
                <span className="text-sm font-medium">{cause.type}</span>
                <span className="text-xs text-gray-400 font-mono">{cause.impact}%</span>
              </div>
              <div className="h-1.5 w-full bg-gray-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-neonBlue to-neonPurple rounded-full" 
                  style={{ width: `${cause.impact}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <p className="text-xs text-gray-500 mt-6 leading-relaxed">
        AI Analysis: Today's high AQI is primarily driven by localized traffic congestion in Downtown Core, exacerbated by low wind speeds.
      </p>
    </div>
  );
}
