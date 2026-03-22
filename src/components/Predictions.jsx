import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Predictions({ forecast }) {
  // Use hourly and daily prediction
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass-card p-6 col-span-12 lg:col-span-8"
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-neonPurple" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-neonBlue to-neonPurple">
            AI Air Quality Forecast
          </span>
        </h2>
        <span className="text-xs text-neonBlue font-mono border border-neonBlue/30 px-2 py-1 rounded-md bg-neonBlue/10">Prediction Confidence: 94%</span>
      </div>

      <div className="space-y-6">
        {/* Hourly Trend Line (Simplified via Flex layout) */}
        <div>
          <h3 className="text-gray-400 text-sm font-medium mb-4 uppercase tracking-wider">Next 5 Hours</h3>
          <div className="flex items-end justify-between gap-2 h-32 relative">
            {/* Draw a subtle dashed line running through */}
            <div className="absolute top-1/2 left-0 w-full h-px border-t border-dashed border-gray-700 -z-10" />
            
            {forecast.hourly.map((item, index) => {
              const heightStr = `${Math.max(20, (item.aqi / 200) * 100)}%`;
              const isHigh = item.aqi > 150;
              return (
                <div key={index} className="flex flex-col items-center flex-1 h-full justify-end group cursor-pointer">
                  <span className={`text-xs font-bold mb-2 opacity-0 group-hover:opacity-100 transition-opacity ${isHigh ? 'text-alertYellow' : 'text-neonGreen'}`}>
                    {item.aqi}
                  </span>
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: heightStr }}
                    transition={{ delay: index * 0.1, duration: 0.5 }}
                    className={`w-full max-w-[40px] rounded-t-lg relative overflow-hidden ${isHigh ? 'bg-alertYellow/20 hover:bg-alertYellow/40 border-t-2 border-alertYellow' : 'bg-neonGreen/20 hover:bg-neonGreen/40 border-t-2 border-neonGreen'}`}
                  >
                    <div className="absolute bottom-0 w-full h-1/2 bg-gradient-to-t from-black/50 to-transparent" />
                  </motion.div>
                  <span className="text-xs text-gray-500 mt-3 font-medium">{item.time}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Daily Outlook */}
        <div className="pt-4 border-t border-glassBorder">
          <h3 className="text-gray-400 text-sm font-medium mb-4 uppercase tracking-wider">Daily Outlook</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {forecast.daily.map((day, index) => {
              const aqiStyle = day.aqi <= 100 ? 'text-neonGreen text-glow' : day.aqi <= 150 ? 'text-alertYellow text-glow' : 'text-alertRed text-glow';
              return (
                <div key={index} className="bg-white/5 border border-white/5 rounded-xl p-3 flex flex-col items-center justify-center hover:bg-white/10 transition-colors">
                  <span className="text-gray-400 text-xs mb-1 font-medium">{day.day}</span>
                  <span className={`text-xl font-bold ${aqiStyle}`}>{day.aqi}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
