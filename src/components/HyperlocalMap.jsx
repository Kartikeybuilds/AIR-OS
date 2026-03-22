import React, { useState } from 'react';
import { motion } from 'framer-motion';

const MOCK_ZONES = [
  { id: 1, name: "Downtown Core", aqi: 180, x: 50, y: 50, size: "lg" },
  { id: 2, name: "North Park", aqi: 45, x: 20, y: 20, size: "md" },
  { id: 3, name: "Industrial Zone", aqi: 240, x: 80, y: 70, size: "lg" },
  { id: 4, name: "West Suburbs", aqi: 85, x: 15, y: 60, size: "md" },
  { id: 5, name: "East Side", aqi: 130, x: 75, y: 30, size: "md" },
  { id: 6, name: "University Campus", aqi: 65, x: 45, y: 80, size: "sm" },
];

export default function HyperlocalMap() {
  const [hoveredZone, setHoveredZone] = useState(null);

  const getZoneColor = (aqi) => {
    if (aqi <= 50) return "bg-neonGreen border-neonGreen glow-green";
    if (aqi <= 100) return "bg-alertYellow border-alertYellow glow-yellow";
    if (aqi <= 200) return "bg-orange-500 border-orange-500 glow-orange";
    return "bg-alertRed border-alertRed glow-red";
  };
  
  const getZonePulse = (aqi) => {
    if (aqi <= 50) return "bg-neonGreen";
    if (aqi <= 100) return "bg-alertYellow";
    if (aqi <= 200) return "bg-orange-500";
    return "bg-alertRed";
  };

  return (
    <div className="relative w-full h-[400px] bg-[#020205] rounded-2xl overflow-hidden border border-glassBorder shadow-[inset_0_0_50px_rgba(0,238,255,0.05)]">
      {/* Grid overlay */}
      <div 
        className="absolute inset-0 opacity-20" 
        style={{
          backgroundImage: `linear-gradient(rgba(0, 238, 255, 0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 238, 255, 0.2) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />
      
      {/* City layout simulation lines */}
      <svg className="absolute inset-0 w-full h-full opacity-30 stroke-neonBlue/30" strokeWidth="1" fill="none">
        <path d="M 0 100 L 400 300 M 100 0 L 250 400 M 400 100 Q 250 150 200 400" />
      </svg>
      {/* Radar scanning effect */}
      <div className="absolute inset-0 w-full h-full rounded-full border border-neonBlue/20 animate-[ping_4s_cubic-bezier(0,0,0.2,1)_infinite] opacity-30 origin-center scale-[2]" style={{left: '50%', top: '50%', transform: 'translate(-50%, -50%)'}} />

      {MOCK_ZONES.map((zone) => {
        const sizeClass = zone.size === 'lg' ? 'w-6 h-6' : zone.size === 'md' ? 'w-4 h-4' : 'w-3 h-3';
        const isHovered = hoveredZone === zone.id;
        
        return (
          <div 
            key={zone.id}
            className="absolute rounded-full z-10 transition-transform cursor-crosshair group"
            style={{ left: `${zone.x}%`, top: `${zone.y}%`, transform: 'translate(-50%, -50%)' }}
            onMouseEnter={() => setHoveredZone(zone.id)}
            onMouseLeave={() => setHoveredZone(null)}
          >
            {/* Blip */}
            <div className={`relative ${sizeClass}`}>
              <div className={`absolute inset-0 rounded-full animate-ping opacity-75 ${getZonePulse(zone.aqi)}`} />
              <div className={`relative w-full h-full rounded-full border-2 bg-black/50 backdrop-blur-sm ${getZoneColor(zone.aqi).split(' ')[1]}`} />
            </div>

            {/* Tooltip */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0.8 }}
              className={`absolute top-full left-1/2 -translate-x-1/2 mt-3 glass-card px-3 py-2 whitespace-nowrap z-50 pointer-events-none ${isHovered ? 'block' : 'hidden'}`}
            >
              <p className="text-xs font-bold text-white mb-0.5">{zone.name}</p>
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-gray-400 font-mono">AQI:</span>
                <span className={`text-sm font-bold ${getZoneColor(zone.aqi).split(' ')[0].replace('bg-', 'text-')} text-glow`}>
                  {zone.aqi}
                </span>
              </div>
            </motion.div>
          </div>
        );
      })}

      <div className="absolute bottom-4 left-4 glass-card px-3 py-2 text-[10px] font-mono tracking-widest text-neonBlue/70 border border-neonBlue/20 bg-black/40">
        LIVE HYPERLOCAL RADAR
      </div>
    </div>
  );
}
