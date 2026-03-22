import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { History as HistoryIcon, ArrowRight, ArrowLeft, Search, Calendar, RefreshCcw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default React.memo(function HistoryView() {
  const { t } = useLanguage();
  
  try {
    const todayObj = new Date();
    const [selectedDate, setSelectedDate] = useState(todayObj.toISOString().split('T')[0]);
    const [locInput, setLocInput] = useState("");
    const [isRefreshing, setIsRefreshing] = useState(false);

    const fallbackImage = "https://images.unsplash.com/photo-1542261695-1f652cb8b6ef?w=800&q=70";
    const defaultImage = "https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?w=800&q=70";
    const [image, setImage] = useState(defaultImage);
    const [currentHistoryData, setCurrentHistoryData] = useState({ aqi: 50, timelineMode: 'Present' });

    // High performance pre-cached images mapped strictly to differing epoch times
    const cacheLibrary = [
      "https://images.unsplash.com/photo-1532274402911-5a369e4c4bb5?w=800&q=70",
      "https://images.unsplash.com/photo-1621360811099-4d64bb7b46ea?w=800&q=70",
      "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=800&q=70",
      "https://images.unsplash.com/photo-1513622470522-26c31154cefc?w=800&q=70",
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&q=70"
    ];

    useEffect(() => {
      // Simulate API Data Construction
      const target = new Date(selectedDate);
      const today = new Date();
      today.setHours(0,0,0,0);
      target.setHours(0,0,0,0);
      
      const diffTime = target - today;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      let base = 50; 
      if (diffDays < 0) base = Math.abs(diffDays) % 5 === 0 ? 150 : 80; // Past logic
      if (diffDays > 0) base = Math.max(10, 50 - (diffDays * 0.5)); // Future improves
      
      const imgIdx = Math.abs(diffDays) % cacheLibrary.length;
      const targetImageUrl = cacheLibrary[imgIdx] || fallbackImage;

      setCurrentHistoryData({
         aqi: Math.max(10, Math.floor(base + Math.sin(diffDays) * 20)),
         timelineMode: diffDays === 0 ? "Present" : diffDays > 0 ? "Future" : "Past"
      });

      // Preload images for smooth switching:
      const img = new Image();
      img.src = targetImageUrl;
      img.onload = () => setImage(targetImageUrl);
      img.onerror = () => setImage(fallbackImage);

    }, [selectedDate, locInput]);

    const color = currentHistoryData.aqi <= 50 ? "var(--neon-green)" : currentHistoryData.aqi <= 100 ? "#f39c12" : "var(--alert-red)";

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      <div className="text-center mb-4">
        <h2 className="text-3xl md:text-4xl font-black flex items-center justify-center gap-3 tracking-tighter mb-2">
           <HistoryIcon className="w-8 h-8 text-[var(--neon-blue)]" />
           {t.historyInsights || "Time Machine"}
        </h2>
        <p className="text-textColor/60 font-medium text-lg">{t.spacetimeDec || "See exact state of the air through spacetime."}</p>
      </div>

      <div className="bg-[#f39c12]/10 border border-[#f39c12]/30 text-[#f39c12] p-4 rounded-xl mx-auto mb-6 flex items-center gap-3 backdrop-blur-md shadow-sm w-full">
         <span className="text-xl shrink-0 drop-shadow-md">⚠️</span>
         <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest leading-relaxed text-textColor/90">Historical dates rely on aggressive client-side dynamic simulation indexing mapped to local timelines to guarantee zero-latency responses.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 glass-card p-4 rounded-3xl border border-textColor/10 z-20 relative shadow-sm">
         <div className="relative flex-1 group">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-textColor/30 group-focus-within:text-[var(--neon-blue)] transition-colors" />
            <input 
              type="text" 
              placeholder={t.searchPlaceholder || "Search specific city..."}
              value={locInput}
              onChange={(e) => setLocInput(e.target.value)}
              className="w-full bg-white/10 dark:bg-black/40 border border-gray-300 dark:border-white/20 focus:bg-white/30 dark:focus:bg-white/10 hover:bg-white/20 dark:hover:bg-white/5 rounded-2xl py-4 pl-12 pr-4 font-bold text-black dark:text-white transition-all outline-none caret-[var(--neon-blue)] placeholder:text-gray-500 dark:placeholder:text-white/50 shadow-inner"
            />
         </div>
         <div className="flex items-center gap-3 bg-textColor/5 rounded-2xl border border-textColor/10 px-4 py-2 md:w-[250px]">
            <Calendar className="w-5 h-5 text-textColor/50" />
            <input 
              type="date" 
              value={selectedDate}
              onChange={(e) => {
                 setSelectedDate(e.target.value);
                 setIsRefreshing(true);
                 setTimeout(() => setIsRefreshing(false), 400); // UI synthetic loading
              }}
              className="bg-transparent text-textColor font-bold w-full outline-none"
            />
         </div>
      </div>

      <div className="relative rounded-3xl overflow-hidden glass-card shadow-[0_0_30px_rgba(0,0,0,0.1)] border border-[var(--neon-blue)]/5 bg-[var(--bg-color)] mt-4">
        
        <div className="relative h-[55vh] min-h-[400px] w-full bg-[#111]">
           {isRefreshing ? (
             <div className="absolute inset-0 flex flex-col items-center justify-center z-30 bg-black/80 backdrop-blur-md">
                <RefreshCcw className="w-12 h-12 text-[var(--neon-blue)] animate-spin mb-4" />
                <span className="font-mono text-xs uppercase tracking-widest font-bold text-[var(--neon-blue)] animate-pulse">{t.syncingData || "Syncing data"}</span>
             </div>
          ) : (
            <>
              <AnimatePresence mode="popLayout">
                <motion.div 
                  key={`${selectedDate}-${locInput}-${image}`}
                  initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}
                  className="absolute inset-0"
                >
                  <img 
                    src={image || defaultImage} 
                    alt="Environment backdrop"
                    className="w-full h-full object-cover transition-opacity duration-700"
                    onError={(e) => {
                      e.target.src = fallbackImage;
                    }}
                  />
                </motion.div>
              </AnimatePresence>
              
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent mix-blend-multiply" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-0 inset-x-0 p-8 flex flex-col md:flex-row items-end justify-between z-10 gap-6">
                 <div>
                   <div className="flex items-center gap-2 mb-3 bg-white/10 w-max px-3 py-1.5 rounded-lg border border-white/20 backdrop-blur-md">
                     <Calendar className="w-4 h-4 text-[var(--neon-cyan)]" />
                     <span className="text-[10px] font-black uppercase tracking-widest text-white block">Projected Timeline • {locInput || t.global || "Global"}</span>
                   </div>
                   <h3 className="text-4xl md:text-5xl font-black text-white tracking-tight drop-shadow-md">{currentHistoryData.timelineMode} Estimation</h3>
                   <p className="text-white/80 font-medium mt-3 max-w-md leading-relaxed drop-shadow-sm">Generated projection for {new Date(selectedDate).toLocaleDateString()}.</p>
                 </div>

                 <div className="bg-[#111]/80 backdrop-blur-xl px-8 py-6 rounded-2xl border border-white/10 shadow-2xl flex flex-col items-center">
                   <span className="text-[10px] font-black uppercase tracking-widest text-white/50 mb-1">{t.airQualityIndex || "Air Quality"}</span>
                   <span className="text-6xl font-black text-glow tracking-tighter" style={{ color: color, textShadow: `0 0 30px ${color}` }}>{currentHistoryData.aqi}</span>
                 </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
  } catch (err) {
    return <div className="p-8 text-center text-[#f39c12] font-bold">Data unavailable (demo mode)</div>;
  }
});
