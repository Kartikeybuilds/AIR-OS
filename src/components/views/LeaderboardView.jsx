import React, { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Star, Globe, MapPin, TrendingUp, TrendingDown, Minus, ArrowUpRight, Award, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const LeaderboardView = React.memo(({ data }) => {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('global');
  const [liveData, setLiveData] = useState(data);

  try {
    React.useEffect(() => {
      setLiveData(data);
    }, [data]);

    React.useEffect(() => {
      const interval = setInterval(() => {
        setLiveData(prev => {
          if (!prev) return prev;
          const tickList = (list) => (list || []).map(city => {
             const change = Math.floor(Math.random() * 5) - 2;
             return { ...city, aqi: Math.max(1, city.aqi + change) };
          });
          return {
            ...prev,
            global: tickList(prev.global),
            india: tickList(prev.india),
            state: tickList(prev.state)
          };
        });
      }, 3500);
      return () => clearInterval(interval);
    }, []);

    const getList = () => {
    switch(activeTab) {
      case 'india': return (liveData?.india || []).slice(0, 8);
      case 'state': return (liveData?.state || []).slice(0, 8);
      default: return (liveData?.global || []).slice(0, 8);
    }
  };

  // Assign mock trends
  const listWithTrends = getList().sort((a,b) => a.aqi - b.aqi).map((city, idx) => {
    const r = Math.random();
    let trend = 'stable';
    if (r > 0.6) trend = 'up'; 
    if (r < 0.3) trend = 'down'; 
    if (idx < 3) trend = Math.random() > 0.5 ? 'down' : 'stable';
    return { ...city, trend };
  });

  const getTrendIcon = (trend) => {
    if (trend === 'down') return <TrendingDown className="w-4 h-4 text-[var(--neon-green)]" title="Improving" />;
    if (trend === 'up') return <TrendingUp className="w-4 h-4 text-[var(--alert-red)]" title="Worsening" />;
    return <Minus className="w-4 h-4 text-textColor/30" title="Stable" />;
  };

  const getAqiColor = (aqi) => {
    if (aqi <= 50) return 'var(--neon-green)';
    if (aqi <= 100) return '#f39c12';
    return 'var(--neon-purple)';
  };

  // V7 Community Feeds removed as requested

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      
      <div className="text-center mb-8">
        <h2 className="text-3xl md:text-4xl font-black tracking-tight mb-3 flex items-center justify-center gap-3">
          <Star className="w-8 h-8 text-[var(--alert-yellow)]" /> {t.cleanestCities || "Cleanest Cities"}
        </h2>
        <p className="text-textColor/60 font-medium">{t.rankLogic || "Real-time global indexing"}</p>
      </div>
      
      <div className="flex justify-center mb-8">
        <div className="inline-flex bg-textColor/5 p-1 rounded-2xl border border-textColor/10 backdrop-blur-md">
          {[
            { id: 'global', icon: Globe, label: t.global || "Global" },
            { id: 'india', icon: MapPin, label: t.india || "India" },
            { id: 'state', icon: MapPin, label: t.state || "State" }
          ].map(tab => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold tracking-widest transition-all uppercase ${active ? 'bg-[var(--neon-purple)]/20 text-[var(--neon-purple)] shadow-[0_0_15px_rgba(157,78,221,0.2)]' : 'text-textColor/50 hover:bg-textColor/5 hover:text-textColor/80'}`}
              >
                <Icon className="w-4 h-4" /> <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Main Leaderboard */}
        <div className="flex-1 space-y-3">
           {listWithTrends.map((city, idx) => {
             const color = getAqiColor(city.aqi);
             return (
               <motion.div 
                 key={idx}
                 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: idx * 0.05 }}
                 className="glass-card flex items-center justify-between p-4 sm:p-6 rounded-2xl border border-textColor/5 hover:bg-textColor/[0.02] transition-colors"
               >
                 <div className="flex items-center gap-4 sm:gap-6">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-sm sm:text-base font-black bg-textColor/5 text-textColor/50 border border-textColor/10 shadow-inner">
                      #{idx + 1}
                    </div>
                    <div>
                      <h4 className="text-base sm:text-lg font-black tracking-wide text-textColor/90">{city.name}</h4>
                      <p className="text-[10px] font-bold text-textColor/40 uppercase tracking-widest">{city.country}</p>
                    </div>
                 </div>
                 
                 <div className="flex items-center gap-6 sm:gap-10">
                    <div className="hidden sm:flex flex-col items-center">
                      <span className="text-[9px] font-bold uppercase text-textColor/40 tracking-widest mb-1">Trend</span>
                      {getTrendIcon(city.trend)}
                    </div>

                    <div className="text-right">
                      <span className="text-[9px] font-bold uppercase text-textColor/40 tracking-widest block mb-0.5">Air Score</span>
                      <span className="text-2xl sm:text-3xl font-black tracking-tighter" style={{ color }}>{city.aqi}</span>
                    </div>
                 </div>
               </motion.div>
             );
           })}
        </div>

        {/* V7 Advanced Community Sidebar removed */}
      </div>
    </div>
  );
  } catch (err) {
    return <div className="p-8 text-center text-[var(--neon-green)] font-bold">Data unavailable (demo mode)</div>;
  }
});

export default LeaderboardView;
