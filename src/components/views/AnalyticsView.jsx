import React, { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Wind, Droplets, Hexagon, Thermometer, CloudFog, Factory, Car, Activity, ChevronDown, ChevronUp, Sun, Eye, Sunrise, Sunset, ThermometerSun, AlertCircle, Compass, Gauge } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default React.memo(function AnalyticsView({ data }) {
  const { t } = useLanguage();
  
  try {
    const { pm25, pm10, co2, no2, so2, o3 } = data?.detailedParameters || { pm25: { value: 0 }, pm10: { value: 0 }, co2: { value: 0 }, no2: { value: 0 }, so2: { value: 0 }, o3: { value: 0 } };
    const { humidity, windSpeed, pressure } = data?.currentStatus || { humidity: 50, windSpeed: 10, pressure: 1013, temperature: 25 };
    const [expandedCause, setExpandedCause] = useState(null);
    const [showOthers, setShowOthers] = useState(false);

  const getStatusColor = (statusName) => {
    switch(statusName) {
      case 'neonGreen': return "text-[var(--neon-green)] border-[var(--neon-green)]/40 bg-[var(--neon-green)]/10";
      case 'alertYellow': return "text-[#f39c12] border-[#f39c12]/40 bg-[#f39c12]/10";
      case 'alertRed': return "text-[var(--alert-red)] border-[var(--alert-red)]/40 bg-[var(--alert-red)]/10";
      default: return "text-[var(--alert-red)] border-[var(--alert-red)]/40 bg-[var(--alert-red)]/10";
    }
  };

  const detailedItems = [
    { key: "PM2.5", data: pm25, icon: CloudFog },
    { key: "PM10", data: pm10, icon: Factory },
    { key: "CO2", data: co2, icon: Activity },
    { key: "NO2", data: no2, icon: Car },
    { key: "SO2", data: so2, icon: Factory },
    { key: "O3", data: o3, icon: Hexagon },
  ];

  const fadeUp = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

  return (
    <div className="space-y-12 pb-12 w-full max-w-6xl mx-auto">
      {/* Standard Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: t.humidity, value: `${humidity}%`, icon: Droplets, color: 'text-[var(--neon-blue)]' },
          { label: t.windSpeed, value: `${windSpeed} km/h`, icon: Wind, color: 'text-[#f39c12]' },
          { label: t.pressure, value: `${pressure} hPa`, icon: Hexagon, color: 'text-[var(--neon-green)]' },
          { label: t.temperature, value: `${data.currentStatus.temperature}°C`, icon: Thermometer, color: 'text-[var(--alert-red)]' },
        ].map((item, i) => (
          <motion.div key={i} variants={fadeUp} initial="hidden" animate="show" transition={{ delay: i * 0.1 }} className="glass-card p-6 relative overflow-hidden group hover:-translate-y-1 transition-transform">
            <div className={`p-3 rounded-2xl bg-${item.color.replace('text-', '')}/10 border border-${item.color.replace('text-', '')}/30 inline-flex mb-4 relative z-10 shadow-sm transition-transform group-hover:scale-110`}>
              <item.icon className={`w-6 h-6 ${item.color}`} />
            </div>
            <h3 className="text-textColor/50 text-[10px] sm:text-xs font-bold tracking-widest uppercase mb-1">{item.label}</h3>
            <p className="text-3xl font-black tracking-tight">{item.value}</p>
          </motion.div>
        ))}
      </div>

      <div>
        <h3 className="text-xl font-black mb-6 flex items-center gap-3 tracking-wide">
          <Activity className="w-6 h-6 text-[var(--neon-blue)]" />
          {t.parameters}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {detailedItems.map((item, i) => {
            const style = getStatusColor(item.data.status);
            const Icon = item.icon;
            return (
              <motion.div key={i} variants={fadeUp} initial="hidden" animate="show" transition={{ delay: 0.2 + i * 0.1 }} className="glass-card p-6 relative overflow-hidden group hover:border-textColor/20 transition-colors">
                <div className="flex justify-between items-start relative z-10">
                  <div className="flex items-center gap-3">
                    <div className={`p-3 rounded-xl border shadow-sm transition-transform duration-500 group-hover:scale-110 ${style}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="font-extrabold tracking-wider text-xl">{item.key}</span>
                  </div>
                  <div className="flex items-baseline gap-1 bg-textColor/5 px-3 py-1 rounded-lg border border-textColor/5">
                    <span className="text-2xl font-black tracking-tight" style={{ color: style.match(/text-\[(.*?)\]/)?.[1] || 'inherit' }}>{item.data.value}</span>
                    <span className="text-[10px] text-textColor/50 font-bold uppercase">{item.data.unit}</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* V8 Expanded "MORE" Section bound to local dictionary */}
      <motion.div variants={fadeUp} initial="hidden" animate="show" transition={{ delay: 0.4 }}>
        <h3 className="text-xl font-black mb-6 flex items-center gap-3 tracking-wide text-textColor/90">
          <Sun className="w-6 h-6 text-[#f39c12]" />
          {t.extendedData}
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {[
            { label: t.sunrise, val: "06:24 AM", icon: Sunrise, color: "var(--neon-blue)" },
            { label: t.sunset, val: "06:41 PM", icon: Sunset, color: "var(--alert-red)" },
            { label: t.visibility, val: "4.2 km", icon: Eye, color: "var(--neon-green)" },
            { label: t.uvIndex, val: "High (7)", icon: Sun, color: "var(--alert-red)" },
            { label: t.feelsLike, val: "26°C", icon: ThermometerSun, color: "#f39c12" },
            { label: t.dewPoint, val: "18°C", icon: Droplets, color: "var(--neon-blue)" },
            { label: t.pressureTrend, val: "Falling", icon: Activity, color: "var(--alert-red)" },
            { label: t.windGust, val: "32 km/h", icon: Wind, color: "var(--neon-green)" },
            { label: t.airDensity, val: "1.2 kg/m³", icon: Gauge, color: "#f39c12" },
            { label: t.windDir, val: "NW", icon: Compass, color: "var(--neon-blue)" }
          ].map((m, i) => {
            const Icon = m.icon;
            return (
              <div key={i} className="glass-card p-5 flex flex-col items-center justify-center text-center border-t border-t-textColor/10 hover:bg-[var(--bg-color)]/50 transition-colors shadow-sm cursor-default">
                 <Icon className="w-6 h-6 mb-3" style={{ color: m.color }} />
                 <p className="text-[9px] uppercase font-black tracking-widest text-textColor/50 mb-1">{m.label}</p>
                 <p className="text-sm font-bold tracking-wide" style={{ color: m.color }}>{m.val}</p>
              </div>
            );
          })}
        </div>
      </motion.div>

      <motion.div variants={fadeUp} initial="hidden" animate="show" transition={{ delay: 0.5 }} className="glass-card p-6 md:p-8 relative overflow-hidden border border-textColor/10">
         <div className="flex items-center justify-between mb-8 relative z-10">
           <h3 className="text-2xl font-black flex items-center gap-3 tracking-wide">
             <CloudFog className="w-8 h-8 text-[var(--neon-blue)]" />
             {t.whyPollution}
           </h3>
         </div>

         <div className="space-y-3 relative z-10">
           {(data?.causes || []).filter(c => c.impact > 0).sort((a,b) => b.impact - a.impact).map((cause, idx) => {
             const isExpanded = expandedCause === idx;
             const isHigh = cause.impact >= 20;
             const isMed = cause.impact >= 10 && !isHigh;
             const color = isHigh ? 'var(--alert-red)' : isMed ? '#f39c12' : 'var(--neon-green)';
             
             return (
               <div key={idx} className={`rounded-xl border transition-all duration-300 overflow-hidden ${isExpanded ? 'border-textColor/20 shadow-xl bg-textColor/[0.03]' : 'border-textColor/5 bg-textColor/[0.01] hover:bg-textColor/[0.04]'}`}>
                 <div onClick={() => setExpandedCause(isExpanded ? null : idx)} className="flex items-center gap-4 p-4 cursor-pointer">
                   <div className="w-32 text-sm font-black tracking-wide">{t[cause.type] || cause.type}</div>
                   <div className="flex-1 h-2 bg-[var(--bg-color)]/50 rounded-full overflow-hidden border border-textColor/10 shadow-inner group">
                     <div className="h-full transition-all duration-1000 ease-out" style={{ width: `${cause.impact}%`, background: color, boxShadow: `0 0 10px ${color}` }} />
                   </div>
                   <div className="w-12 text-right text-xs font-mono font-bold" style={{ color }}>{cause.impact}%</div>
                   <div className={`p-1 rounded-full transition-colors ${isExpanded ? 'bg-textColor/10' : ''}`}>
                      {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4 text-textColor/30" />}
                   </div>
                 </div>
                 
                 <AnimatePresence>
                   {isExpanded && (
                     <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                       <div className="px-5 pb-5 pt-1 text-sm text-textColor/80 font-medium leading-relaxed border-t border-textColor/5 mt-2">
                         {t[`${cause.type}Desc`]}
                       </div>
                     </motion.div>
                   )}
                 </AnimatePresence>
               </div>
             );
           })}

           {/* OTHERS DROPDOWN FOR 0 IMPACT CAUSES */}
           {(data?.causes || []).filter(c => c.impact === 0).length > 0 && (
             <div className={`rounded-xl border transition-all duration-300 overflow-hidden ${showOthers ? 'border-textColor/20 shadow-xl bg-textColor/[0.03]' : 'border-textColor/5 bg-textColor/[0.01] hover:bg-textColor/[0.04]'}`}>
               <div onClick={() => setShowOthers(!showOthers)} className="flex items-center gap-4 p-4 cursor-pointer">
                 <div className="w-32 text-sm font-black tracking-wide text-textColor/50">Others (0%)</div>
                 <div className="flex-1 h-2 bg-transparent rounded-full border border-textColor/5" />
                 <div className="w-12 text-right text-xs font-mono font-bold text-textColor/30">0%</div>
                 <div className={`p-1 rounded-full transition-colors ${showOthers ? 'bg-textColor/10' : ''}`}>
                    {showOthers ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4 text-textColor/30" />}
                 </div>
               </div>
               
               <AnimatePresence>
                 {showOthers && (
                   <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                     <div className="px-5 pb-5 pt-1 text-sm text-textColor/60 font-medium leading-relaxed border-t border-textColor/5 mt-2 flex flex-wrap gap-2">
                       {(data?.causes || []).filter(c => c.impact === 0).map((cause, idx) => (
                         <span key={idx} className="px-3 py-1 rounded-lg bg-textColor/5 text-xs font-bold uppercase tracking-widest">{t[cause.type] || cause.type}</span>
                       ))}
                     </div>
                   </motion.div>
                 )}
               </AnimatePresence>
             </div>
           )}
         </div>
      </motion.div>
    </div>
  );
  } catch (err) {
    return <div className="p-8 text-center text-[var(--alert-red)] font-bold">Data unavailable (demo mode)</div>;
  }
});
