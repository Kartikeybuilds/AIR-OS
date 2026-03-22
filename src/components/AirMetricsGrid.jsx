import React from 'react';
import { Wind, Droplets, Thermometer, Hexagon } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AirMetricsGrid({ data }) {
  const { aqi, humidity, windSpeed, pressure, status } = data;

  const getAqiColor = (val) => {
    if (val <= 50) return { text: "text-neonGreen", glow: "box-glow-green", bg: "bg-neonGreen/10", border: "border-neonGreen/50" };
    if (val <= 100) return { text: "text-alertYellow", glow: "box-glow-yellow", bg: "bg-alertYellow/10", border: "border-alertYellow/50" };
    if (val <= 200) return { text: "text-orange-500", glow: "box-shadow-[0_0_15px_rgba(249,115,22,0.3)]", bg: "bg-orange-500/10", border: "border-orange-500/50" };
    return { text: "text-alertRed", glow: "box-glow-red", bg: "bg-alertRed/10", border: "border-alertRed/50" };
  };

  const aqiStyles = getAqiColor(aqi);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <motion.div 
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-2 md:grid-cols-4 gap-4"
    >
      {/* Primary AQI Card - spans 2 columns */}
      <motion.div variants={item} className={`col-span-2 row-span-2 glass-card p-6 flex flex-col justify-between relative overflow-hidden group`}>
        {/* Glow orb */}
        <div className={`absolute -right-20 -top-20 w-64 h-64 rounded-full blur-[80px] opacity-20 ${aqiStyles.bg.replace('/10', '')}`} />
        
        <div className="flex justify-between items-start z-10">
          <div>
            <h2 className="text-gray-400 font-medium text-sm tracking-widest uppercase">Air Quality Index</h2>
            <div className="mt-2 flex items-baseline gap-2">
              <span className={`text-6xl font-bold tracking-tighter ${aqiStyles.text} text-glow`}>
                {aqi}
              </span>
              <span className="text-xl text-gray-500 font-medium">AQI</span>
            </div>
          </div>
          <div className={`px-4 py-1.5 rounded-full ${aqiStyles.bg} ${aqiStyles.border} border backdrop-blur-md`}>
            <span className={`text-sm font-semibold tracking-wide ${aqiStyles.text}`}>{status}</span>
          </div>
        </div>

        <div className="mt-8 z-10">
          <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
            <div 
              className={`h-full ${aqiStyles.bg.replace('/10', '')} ${aqiStyles.glow}`}
              style={{ width: `${Math.min((aqi / 500) * 100, 100)}%` }}
            />
          </div>
          <div className="flex justify-between mt-2 text-xs text-gray-500 font-mono">
            <span>0</span>
            <span>100</span>
            <span>200</span>
            <span>300</span>
            <span>400</span>
            <span>500+</span>
          </div>
        </div>
      </motion.div>

      {/* Secondary Metrics */}
      <MetricCard 
        label="Humidity" 
        value={`${humidity}%`} 
        icon={<Droplets className="w-5 h-5 text-neonBlue" />} 
        delay={0.2}
      />
      <MetricCard 
        label="Wind Speed" 
        value={`${windSpeed} km/h`} 
        icon={<Wind className="w-5 h-5 text-neonPurple" />} 
        delay={0.3}
      />
      <MetricCard 
        label="Pressure" 
        value={`${pressure} hPa`} 
        icon={<Hexagon className="w-5 h-5 text-neonGreen" />} 
        delay={0.4}
      />
      <MetricCard 
        label="Temperature" 
        value="24°C" 
        icon={<Thermometer className="w-5 h-5 text-alertYellow" />} 
        delay={0.5}
      />
    </motion.div>
  );
}

function MetricCard({ label, value, icon, delay }) {
  return (
    <motion.div 
      variants={{
        hidden: { opacity: 0, scale: 0.9 },
        show: { opacity: 1, scale: 1 }
      }}
      className="glass-card p-4 flex flex-col justify-between hover:bg-white/[0.03] transition-colors cursor-default"
    >
      <div className="flex justify-between items-start">
        <span className="p-2 rounded-xl bg-white/5 border border-white/10">
          {icon}
        </span>
      </div>
      <div className="mt-4">
        <h3 className="text-gray-400 text-xs font-medium tracking-wider uppercase mb-1">{label}</h3>
        <p className="text-2xl font-bold tracking-tight text-white">{value}</p>
      </div>
    </motion.div>
  );
}
