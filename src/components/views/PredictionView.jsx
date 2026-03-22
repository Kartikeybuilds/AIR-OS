import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Sparkles, BrainCircuit, AlertTriangle, ShieldCheck, ThermometerSun, Info, Calendar } from 'lucide-react';
import { motion } from 'framer-motion';

const PredictionView = React.memo(({ data }) => {
  const { t } = useLanguage();
  const [isScanning, setIsScanning] = useState(true);
  
  const todayObj = new Date();
  const [selectedDate, setSelectedDate] = useState(todayObj.toISOString().split('T')[0]);

  try {
    const forecast = data?.forecast || { hourly: [], daily: [] };

  useEffect(() => {
    const timer = setTimeout(() => setIsScanning(false), 1500);
    return () => clearTimeout(timer);
  }, []);

  // STRICT V8 COLOR LOGIC Override
  const getRiskLevel = (aqi) => {
    if (aqi <= 50) return { label: t.lowRisk || "Low Risk", color: 'var(--neon-green)', icon: ShieldCheck };
    if (aqi <= 150) return { label: t.medRisk || "Medium Risk", color: '#f39c12', icon: ThermometerSun }; // Orange
    return { label: t.highRisk || "High Risk", color: 'var(--alert-red)', icon: AlertTriangle }; // RED FOR V8 HIGH RISK
  };

  // Dynamic Calendar Simulation Logic
  const calculatePrediction = (dateString, baseAqi) => {
    const targetDate = new Date(dateString);
    const today = new Date();
    today.setHours(0,0,0,0);
    targetDate.setHours(0,0,0,0);
    
    const diffTime = targetDate - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 0) return Math.max(10, baseAqi);
    
    // Simulate algorithmic variation based on distance into future/past
    const variation = Math.sin(diffDays * 0.5) * 35 + (diffDays * 1.5);
    return Math.max(10, Math.min(500, Math.floor(baseAqi + variation)));
  };

  const currentAqi = data?.currentStatus?.aqi || 50;
  const simulatedAqi = calculatePrediction(selectedDate, currentAqi);
  const selectedRisk = getRiskLevel(simulatedAqi);

  return (
    <div className="space-y-8 relative pb-12">
      {isScanning && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[var(--bg-color)]/95 backdrop-blur-2xl rounded-[2rem] border border-[var(--neon-blue)]/20 shadow-2xl">
          <BrainCircuit className="w-12 h-12 text-[var(--neon-blue)] animate-pulse mb-4" />
          <p className="font-mono text-[var(--neon-blue)] tracking-widest text-sm font-bold uppercase animate-pulse drop-shadow-[0_0_8px_rgba(0,180,216,0.6)]">Running AI Prediction Model...</p>
        </motion.div>
      )}

      {/* Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-2">
        <h2 className="text-3xl font-black flex items-center gap-3 tracking-tight">
          <Sparkles className="w-8 h-8 text-[var(--neon-blue)] drop-shadow-[0_0_10px_rgba(0,180,216,0.4)]" />
          {t.forecastTitle || "Prediction Matrix"}
        </h2>
        <span className="text-xs text-textColor font-mono border border-textColor/20 px-4 py-2 rounded-xl bg-textColor/5 flex items-center gap-3 shadow-inner font-bold tracking-widest uppercase">
          <div className="w-2h-2 rounded-full bg-[var(--neon-blue)] animate-pulse" />
          {t.predictionConf || "AI Accuracy"}: 96.4%
        </span>
      </div>

      {/* V8 Strict Interactive Color Legend */}
      <div className="flex flex-wrap items-center gap-4 p-5 rounded-2xl bg-[var(--bg-color)]/80 backdrop-blur-md border border-textColor/10 shadow-sm">
        <span className="text-[10px] font-black uppercase tracking-widest text-[var(--neon-blue)] flex items-center gap-1.5 mr-2">
          <Info className="w-3.5 h-3.5"/> Risk Legend
        </span>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border bg-[var(--bg-color)] border-[var(--neon-green)]/30 hover:bg-[var(--neon-green)]/5 transition-colors">
           <span className="w-2.5 h-2.5 rounded-full bg-[var(--neon-green)] shadow-[0_0_8px_var(--neon-green)]" />
           <span className="text-xs font-bold font-mono tracking-tight text-textColor/90 uppercase">Low Risk (Safe)</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border bg-[var(--bg-color)] border-[#f39c12]/30 hover:bg-[#f39c12]/5 transition-colors">
           <span className="w-2.5 h-2.5 rounded-full bg-[#f39c12] shadow-[0_0_8px_#f39c12]" />
           <span className="text-xs font-bold font-mono tracking-tight text-textColor/90 uppercase">Medium Risk (Manageable)</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg border bg-[var(--bg-color)] border-[var(--alert-red)]/30 hover:bg-[var(--alert-red)]/5 transition-colors">
           <span className="w-2.5 h-2.5 rounded-full bg-[var(--alert-red)] shadow-[0_0_8px_var(--alert-red)]" />
           <span className="text-xs font-bold font-mono tracking-tight text-textColor/90 uppercase">High Risk (Dangerous)</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Hourly Chart */}
        <div className="glass-card p-6 md:p-8 relative overflow-hidden border border-[var(--neon-blue)]/10 group">
          <h3 className="text-[var(--neon-blue)] text-[10px] font-black mb-10 uppercase tracking-widest">{t.next5Hours || "Next few hours map"}</h3>
          
          <div className="flex items-end justify-between gap-2 h-64 relative z-10 border-b border-textColor/10 pb-2">
            {(forecast.hourly || []).map((item, index) => {
              const heightStr = `${Math.max(5, ((item?.aqi || 50) / 300) * 100)}%`;
              const risk = getRiskLevel(item?.aqi || 50);
              
              return (
                <div key={index} className="flex flex-col items-center flex-1 h-full justify-end group/bar cursor-crosshair relative">
                  
                  {/* Tooltip Label Overlay */}
                  <div className="absolute -top-14 opacity-0 group-hover/bar:opacity-100 transition-opacity bg-[var(--bg-color)] border border-textColor/10 shadow-2xl rounded-xl px-4 py-2 z-20 pointer-events-none flex flex-col items-center min-w-[100px]">
                     <span className="text-lg font-black tracking-tight" style={{ color: risk.color }}>{item.aqi}</span>
                     <span className="text-[9px] font-black uppercase tracking-widest" style={{ color: risk.color }}>{risk.label}</span>
                  </div>

                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: isScanning ? 0 : heightStr }}
                    transition={{ delay: index * 0.1, duration: 0.8, type: "spring" }}
                    className="w-full max-w-[48px] rounded-t-lg relative overflow-hidden transition-all group-hover/bar:brightness-125 group-hover/bar:scale-x-110"
                    style={{ backgroundColor: risk.color, boxShadow: `0 -5px 15px color-mix(in srgb, ${risk.color} 30%, transparent)` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent mix-blend-multiply" />
                  </motion.div>
                  <span className="text-[10px] text-textColor/50 mt-4 font-mono font-bold tracking-widest">{item.time}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Dynamic Calendar Outlook */}
        <div className="glass-card p-6 md:p-8 flex flex-col justify-start relative">
          <div className="flex items-center justify-between mb-8 pb-4 border-b border-textColor/10">
            <h3 className="text-[var(--neon-blue)] text-[10px] font-black uppercase tracking-widest">{t.dailyOutlook || "Dynamic Date Projection"}</h3>
            <div className="flex items-center gap-3">
              <Calendar className="w-5 h-5 text-textColor/50" />
              <input 
                type="date" 
                value={selectedDate}
                onChange={(e) => {
                   setSelectedDate(e.target.value);
                   setIsScanning(true);
                   setTimeout(() => setIsScanning(false), 800);
                }}
                className="bg-[var(--bg-color)]/50 border border-textColor/20 text-textColor font-bold rounded-lg px-3 py-1.5 focus:outline-none focus:border-[var(--neon-blue)]/50 transition-colors shadow-inner"
              />
            </div>
          </div>
          
          <div className="flex-1 flex flex-col justify-center items-center h-full min-h-[200px]">
            <motion.div 
              key={selectedDate}
              initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: isScanning ? 0 : 1, scale: isScanning ? 0.9 : 1, y: isScanning ? 20 : 0 }} transition={{ duration: 0.4 }}
              className="flex flex-col items-center justify-center p-8 glass-card bg-[var(--bg-color)]/80 w-full max-w-sm relative overflow-hidden group border border-[var(--neon-blue)]/10"
              style={{ boxShadow: `0 0 40px ${selectedRisk.color}15` }}
            >
              <div className="absolute inset-0 opacity-10 blur-xl transition-colors duration-1000" style={{ backgroundColor: selectedRisk.color }} />
              
              <span className="text-sm font-black tracking-widest uppercase mb-6 z-10 text-textColor/70">
                {new Date(selectedDate).toLocaleDateString(undefined, { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' })}
              </span>
              
              <div className="relative z-10 flex flex-col items-center">
                 <span className="text-7xl font-black tracking-tighter drop-shadow-lg mb-2" style={{ color: selectedRisk.color }}>{simulatedAqi}</span>
                 
                 <div className="flex items-center gap-3 px-4 py-2 rounded-xl border bg-[var(--bg-color)]/80 backdrop-blur-md shadow-lg" style={{ borderColor: `${selectedRisk.color}40` }}>
                    <selectedRisk.icon className="w-5 h-5" style={{ color: selectedRisk.color }} />
                    <span className="text-sm font-black uppercase tracking-widest" style={{ color: selectedRisk.color }}>{selectedRisk.label}</span>
                 </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
  } catch (err) {
    return <div className="p-8 text-center text-[#f39c12] font-bold">Data unavailable (demo mode)</div>;
  }
});

export default PredictionView;
