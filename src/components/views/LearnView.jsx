import React, { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { BookOpen, Wind, Activity, Factory, Info, CheckCircle2, Droplets, Sun, Eye, ThermometerSun, Gauge, Car, Hexagon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LearnView() {
  const { t } = useLanguage();
  
  try {
    const [activeCategory, setActiveCategory] = useState('pollutants');

  const knowledgeBase = t.knowledgeBase || { pollutantsLabel: "", weatherLabel: "", pollutants: [], weather: [] };
  const currentList = knowledgeBase[activeCategory] || knowledgeBase.pollutants || [];

  const getIcon = (id) => {
    switch (id) {
      case "pm25": return Wind; case "pm10": return Factory; case "co2": return Activity; case "no2": return Car; case "so2": return Factory; case "o3": return Hexagon;
      case "dewPoint": return Droplets; case "uvIndex": return Sun; case "visibility": return Eye; case "feelsLike": return ThermometerSun; case "airDensity": return Gauge; case "pressureTrend": return Activity;
      default: return Info;
    }
  };
  
  const getColor = (idx) => {
    const pallete = ["var(--neon-blue)", "#f39c12", "var(--neon-green)", "var(--alert-red)", "var(--neon-purple)"];
    return pallete[idx % 5];
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      <div className="text-center mb-10">
        <h2 className="text-3xl md:text-4xl font-black flex items-center justify-center gap-3 tracking-tighter mb-3">
          <BookOpen className="w-8 h-8 text-[var(--neon-blue)]" />
          {t.learnTitle}
        </h2>
        <p className="text-textColor/60 font-medium text-lg">{t.termsOverview}</p>
      </div>

      <div className="flex justify-center mb-8">
        <div className="inline-flex bg-textColor/5 p-1 rounded-2xl border border-textColor/10 backdrop-blur-md">
          {[
            { id: 'pollutants', label: knowledgeBase.pollutantsLabel },
            { id: 'weather', label: knowledgeBase.weatherLabel }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id)}
              className={`px-6 py-3 rounded-xl text-[10px] md:text-xs font-black tracking-widest transition-all uppercase ${activeCategory === tab.id ? 'bg-[var(--neon-blue)] text-white shadow-[0_0_15px_rgba(0,180,216,0.3)]' : 'text-textColor/50 hover:bg-textColor/5'}`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {currentList.map((item, idx) => {
            const Icon = getIcon(item.id);
            const color = getColor(idx);
            return (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ delay: idx * 0.1 }}
                className="glass-card p-6 relative overflow-hidden group border border-textColor/10 hover:border-textColor/20 transition-all hover:-translate-y-1 shadow-sm"
              >
                <div className="absolute top-0 inset-x-0 h-1" style={{ backgroundColor: color }} />
                
                <h3 className="text-lg font-black tracking-tight mb-5 flex items-center gap-3" style={{ color: color }}>
                  <div className="p-2 rounded-lg bg-textColor/5 border border-textColor/5 shadow-inner">
                     <Icon className="w-4 h-4" />
                  </div>
                  {item.title}
                </h3>
                
                <ul className="space-y-3 mb-5">
                  {(item.facts || []).map((fact, i) => (
                    <li key={i} className="flex items-start gap-3 text-xs font-bold text-textColor/70">
                      <span className="shrink-0 w-1.5 h-1.5 rounded-full mt-1.5 shadow-sm" style={{ backgroundColor: color }} />
                      <span className="leading-relaxed">{fact}</span>
                    </li>
                  ))}
                </ul>

                <div className="bg-textColor/5 p-4 rounded-xl border border-textColor/5 flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-[var(--neon-green)] shrink-0" />
                  <div>
                    <span className="text-[9px] font-black uppercase tracking-widest text-textColor/40 block mb-1">{t.safe || "Safety Action"}</span>
                    <p className="text-xs font-bold text-textColor/90">{item.safeAction}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
  } catch (err) {
    return <div className="p-8 text-center text-[var(--neon-blue)] font-bold">Data unavailable (demo mode)</div>;
  }
}
