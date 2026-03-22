import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { ShieldAlert, CheckCircle2, XCircle, Clock, Map, Navigation2, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default React.memo(function SafetyView({ data }) {
  const { t } = useLanguage();
  const [isNavigating, setIsNavigating] = useState(false);
  const [navProgress, setNavProgress] = useState(0);

  try {
    const aqi = data?.currentStatus?.aqi || 50;
    const safetyRoutes = data?.currentStatus?.safetyRoutes || "Park Side Ave";

  useEffect(() => {
    let interval;
    if (isNavigating) {
       interval = setInterval(() => {
         setNavProgress(p => p >= 100 ? 100 : p + 2);
       }, 500);
    } else {
       setNavProgress(0);
    }
    return () => clearInterval(interval);
  }, [isNavigating]);

  const getGuidelines = () => {
    if (aqi <= 50) return {
      mask: t.safe || "Not Required", color: "var(--neon-green)",
      dos: ["Open windows", "Exercise outside", "Enjoy the outdoors"],
      donts: ["No restrictions"]
    };
    if (aqi <= 100) return {
      mask: "Optional", color: "#f39c12",
      dos: ["Light walking is fine", "Keep windows open at noon"],
      donts: ["Don't run near heavy traffic"]
    };
    if (aqi <= 200) return {
      mask: "N95 Recommended", color: "var(--alert-red)",
      dos: ["Turn on purifiers", "Close all windows", "Take Vitamin C"],
      donts: ["Do NOT jog outside", "Avoid burning anything"]
    };
    return {
      mask: "Strict N95 Mandatory", color: "var(--alert-red)",
      dos: ["Seal windows securely", "Keep purifiers on max", "Use inhalers"],
      donts: ["ABSOLUTELY NO OUTDOOR EXERCISE", "Never go out unmasked"]
    };
  };

  const guidelines = getGuidelines();

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-black flex items-center justify-center gap-3 tracking-tighter mb-3">
          <ShieldAlert className="w-10 h-10 text-[var(--neon-blue)] drop-shadow-[0_0_15px_var(--neon-blue)]" />
          {t.safetyEngine || "Safety Engine"}
        </h2>
        <p className="text-textColor/60 font-medium text-lg">{t.dosAndDonts}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6 md:p-8 bg-gradient-to-b from-[var(--neon-green)]/10 to-transparent border-t-[3px] border-t-[var(--neon-green)] shadow-sm">
          <h3 className="text-xl font-black tracking-widest uppercase mb-6 flex items-center gap-3 text-[var(--neon-green)]">
            <CheckCircle2 className="w-7 h-7" /> DO
          </h3>
          <ul className="space-y-4">
            {guidelines.dos.map((item, idx) => (
              <li key={idx} className="flex items-start gap-4 text-base font-bold text-textColor/90 bg-[var(--bg-color)]/50 border border-textColor/5 p-4 rounded-xl shadow-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--neon-green)] mt-1.5 shrink-0 shadow-[0_0_8px_var(--neon-green)]" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-6 md:p-8 bg-gradient-to-b from-[var(--alert-red)]/10 to-transparent border-t-[3px] border-t-[var(--alert-red)] shadow-sm">
          <h3 className="text-xl font-black tracking-widest uppercase mb-6 flex items-center gap-3 text-[var(--alert-red)]">
            <XCircle className="w-7 h-7" /> DON'T
          </h3>
          <ul className="space-y-4">
            {guidelines.donts.map((item, idx) => (
              <li key={idx} className="flex items-start gap-4 text-base font-bold text-textColor/90 bg-[var(--bg-color)]/50 border border-textColor/5 p-4 rounded-xl shadow-sm">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--alert-red)] mt-1.5 shrink-0 shadow-[0_0_8px_var(--alert-red)]" />
                <span className="leading-relaxed">{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-full bg-gradient-to-l from-[var(--neon-blue)]/10 to-transparent pointer-events-none" />
        <div className="flex items-center gap-6 z-10 w-full md:w-auto">
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase tracking-widest text-textColor/50 mb-1">{t.maskSuggestion}</span>
            <span className="text-2xl font-black tracking-tight" style={{ color: guidelines.color }}>{guidelines.mask}</span>
          </div>
        </div>
        <div className="flex items-center gap-4 z-10 w-full md:w-auto bg-[var(--bg-color)]/50 backdrop-blur-md px-6 py-4 rounded-2xl border border-textColor/5 shadow-sm">
          <Clock className="w-8 h-8 text-[var(--neon-blue)]" />
          <div className="flex flex-col">
            <span className="text-[10px] font-black uppercase tracking-widest text-textColor/50 mb-1">{t.outdoorTiming}</span>
            <span className="text-sm font-bold text-textColor/90">Safest Window is <strong className="text-[var(--neon-blue)]">1 PM - 4 PM</strong></span>
          </div>
        </div>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 md:p-8 border border-[var(--neon-blue)]/20 shadow-[0_0_30px_rgba(0,180,216,0.1)] relative overflow-hidden bg-gradient-to-br from-[var(--bg-color)] to-[var(--bg-color)]">
        
         <div className="flex items-center justify-between mb-8 relative z-10">
           <h3 className="text-sm font-black uppercase tracking-widest text-textColor/50 flex items-center gap-2">
             <Map className="w-5 h-5 text-[var(--neon-blue)] drop-shadow-[0_0_8px_rgba(0,180,216,0.4)]" /> {t.routingIntelligence || "Routing Intelligence"}
           </h3>
           <div className="flex flex-col sm:flex-row items-end sm:items-center gap-3">
              <span className="text-[9px] font-bold uppercase tracking-widest leading-relaxed text-[#f39c12] bg-[#f39c12]/10 px-4 py-2 rounded-xl border border-[#f39c12]/30 max-w-sm text-right sm:text-left shadow-sm">
                ⚠️ This feature is currently in simulation mode. Accurate results require advanced or paid APIs. Full functionality will be available in future updates.
              </span>
              <div className="bg-textColor/5 rounded-full px-4 py-1.5 flex items-center gap-2 border border-textColor/10 hidden sm:flex">
                 <span className="w-2 h-2 rounded-full bg-[var(--neon-green)] animate-pulse" />
                 <span className="text-[10px] font-bold uppercase text-textColor/50 tracking-widest">{t.gpsLinked || "GPS Linked"}</span>
              </div>
           </div>
        </div>
        
        <div className="flex flex-col lg:flex-row gap-8 relative z-10">
           
           <div className="flex-1 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&q=70')] bg-cover bg-center rounded-3xl h-[350px] border border-textColor/20 shadow-inner relative overflow-hidden group">
              <div className="absolute inset-0 bg-black/60 mix-blend-multiply transition-colors duration-1000" style={{ backgroundColor: isNavigating ? 'rgba(0,0,0,0.8)' : '' }} />
              
              <div className="absolute top-4 inset-x-4">
                 <div className="bg-[#111] backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl p-3 flex flex-col gap-2">
                    <div className="flex items-center gap-3 px-3">
                       <div className="w-3 h-3 rounded-full border-2 border-[var(--neon-blue)] shrink-0" />
                       <input type="text" disabled value={t.homeLocation || "Home"} className="bg-transparent font-bold text-white text-sm outline-none w-full" />
                    </div>
                    <div className="h-[1px] bg-white/10 w-full ml-4" />
                    <div className="flex items-center gap-3 px-3">
                       <MapPin className="w-3 h-3 text-[var(--alert-red)] shrink-0" />
                       <input type="text" disabled value="Tech Park Sector 4" className="bg-transparent font-bold text-white text-sm outline-none w-full" />
                    </div>
                 </div>
              </div>

              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 350" preserveAspectRatio="none">
                 <path d="M 50 250 Q 150 250 200 150 T 350 100" fill="none" stroke="var(--alert-red)" strokeWidth="8" strokeDasharray="10 10" className={`opacity-60 transition-opacity ${isNavigating && 'opacity-20'}`} />
                 <path d="M 50 250 Q 100 280 250 200 T 350 100" fill="none" stroke="var(--neon-green)" strokeWidth="12" strokeLinecap="round" className="drop-shadow-[0_0_12px_rgba(45,204,112,0.6)]" />
                 {isNavigating && (
                   <motion.circle 
                     r="8" fill="#fff" className="drop-shadow-[0_0_15px_#fff]"
                     initial={{ offsetDistance: "0%" }} animate={{ offsetDistance: "100%" }} transition={{ duration: 15, ease: "linear", repeat: Infinity }}
                     style={{ offsetPath: `path("M 50 250 Q 100 280 250 200 T 350 100")` }}
                   />
                 )}
              </svg>

              {!isNavigating && (
                 <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm transition-all z-20">
                    <button onClick={() => setIsNavigating(true)} className="px-8 py-4 bg-[var(--neon-blue)] hover:bg-[#0096c7] text-white rounded-full font-black tracking-widest uppercase shadow-[0_0_30px_rgba(0,180,216,0.5)] flex items-center gap-3 transform hover:scale-105 transition-all active:scale-95">
                       <Navigation2 className="w-5 h-5 fill-white" /> {t.startAnalysis || "Start"}
                    </button>
                 </div>
              )}

              <AnimatePresence>
                 {isNavigating && (
                   <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 50, opacity: 0 }} className="absolute bottom-4 inset-x-4 bg-[#111] backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl flex items-center justify-between">
                      <div className="flex flex-col">
                         <span className="text-[28px] font-black text-[var(--neon-green)] tracking-tighter leading-none mb-1 text-glow">{t.minTraveled || "14 Min"}</span>
                         <span className="text-xs font-bold text-white/50 tracking-wide">{t.trafficNormal || "Normal Traffic"}</span>
                      </div>
                      <div className="flex items-center gap-3">
                         <div className="text-right hidden sm:block">
                            <span className="text-[9px] uppercase tracking-widest block text-white/40">{t.airQualityIndex || "Air Quality"}</span>
                            <span className="text-sm font-black text-[var(--neon-green)]">{t.airQualExcellent || "Excellent"}</span>
                         </div>
                         <button onClick={() => setIsNavigating(false)} className="w-10 h-10 rounded-full bg-[var(--alert-red)]/20 border border-[var(--alert-red)]/50 flex items-center justify-center text-[var(--alert-red)] hover:bg-[var(--alert-red)] hover:text-white transition-colors">
                            <XCircle className="w-5 h-5" />
                         </button>
                      </div>
                   </motion.div>
                 )}
              </AnimatePresence>
           </div>

           <div className="w-full lg:w-72 flex flex-col justify-center gap-4">
              <div className={`p-5 rounded-2xl border transition-all ${isNavigating ? 'border-textColor/5 opacity-50' : 'border-textColor/10 bg-[var(--bg-color)]/50'}`}>
                 <span className="text-[10px] font-black uppercase tracking-widest text-textColor/40 mb-2 block">{t.originalRoute || "Original Route"}</span>
                 <div className="flex justify-between items-end mb-1">
                    <span className="text-lg font-black tracking-tight">Main Highway</span>
                    <span className="text-2xl font-black text-[var(--alert-red)]">{Math.floor(aqi * 1.5)} AQI</span>
                 </div>
                 <span className="text-xs text-[var(--alert-red)] font-bold">{t.heavyTraffic || "Toxic Zone"}</span>
              </div>
              
              <div className={`p-5 rounded-2xl border transition-all ${isNavigating ? 'border-[var(--neon-green)] shadow-[0_0_30px_rgba(45,204,112,0.15)] bg-[var(--neon-green)]/10 scale-105 transform origin-left' : 'border-[var(--neon-green)]/30 bg-[var(--neon-green)]/5'}`}>
                 <span className="text-[10px] font-black uppercase tracking-widest text-[var(--neon-green)] mb-2 block flex items-center gap-2">
                   <Navigation2 className="w-3 h-3" /> {t.recommendedAlt || "Recommended Alt"}
                 </span>
                 <div className="flex justify-between items-end mb-1">
                    <span className="text-lg font-black tracking-tight">{safetyRoutes}</span>
                    <span className="text-2xl font-black text-[var(--neon-green)] text-glow">{Math.max(10, Math.floor(aqi * 0.4))} AQI</span>
                 </div>
                 <span className="text-xs text-textColor/70 font-bold">{t.avoidsPM25 || "Avoids PM2.5"}</span>
              </div>
           </div>
        </div>
      </motion.div>

    </div>
  );
  } catch (err) {
    return <div className="p-8 text-center text-[var(--neon-blue)] font-bold">Data unavailable (demo mode)</div>;
  }
});
