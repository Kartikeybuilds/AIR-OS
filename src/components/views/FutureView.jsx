import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Globe2, Search, Calendar } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default React.memo(function FutureView() {
  const { t } = useLanguage();

  try {
    const environmentImages = [
    "https://images.unsplash.com/photo-1590559899731-a382839cead5?w=1600&auto=format&fit=crop&q=80",
    "https://images.unsplash.com/photo-1473448912268-2022ce9509d8?w=1600&auto=format&fit=crop&q=80"
  ];

  const [bgImage, setBgImage] = useState(environmentImages[0]);
  const [city, setCity] = useState("Delhi");
  const [stamp, setStamp] = useState("future"); 
  const [simData, setSimData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setBgImage(environmentImages[Math.floor(Math.random() * environmentImages.length)]);
  }, []);

  const handleSimulate = async () => {
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:3001/api/future?city=${city}`);
      const data = await res.json();
      setSimData(data);
      setBgImage(data.images.future);
      setStamp("future");
    } catch (e) {
      setSimData({
        scenario: "Dystopia",
        aqi: 450,
        description: "Heavy smog warning. Predicted severe industrial pollution simulation fallback.",
        images: { past: environmentImages[0], present: environmentImages[0], future: environmentImages[1] }
      });
      setBgImage(environmentImages[1]);
      setStamp("future");
    } finally {
      setLoading(false);
    }
  };

  const handleStampChange = (newStamp) => {
    if (!simData) return;
    setStamp(newStamp);
    setBgImage(simData.images[newStamp]);
  };

  return (
    <div className="relative h-[85vh] min-h-[600px] w-full rounded-[2rem] overflow-hidden group shadow-2xl border border-[var(--neon-blue)]/10 bg-[#111]">
      <AnimatePresence mode="popLayout">
        <motion.div 
          key={bgImage}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.5 }}
          className="absolute inset-0 bg-cover bg-center transition-transform duration-[30s] ease-linear scale-110"
          style={{ backgroundImage: `url('${bgImage}')` }}
        />
      </AnimatePresence>
      
      <div className="absolute inset-0 bg-gradient-to-t from-[#111]/90 via-[#111]/30 to-transparent mix-blend-multiply z-0" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent z-0" />

      <motion.div 
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.5 }}
        className="absolute inset-0 z-10 p-8 md:p-16 flex flex-col justify-end md:justify-center max-w-3xl"
      >
        <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-4 text-white leading-tight">
          {simData ? simData.scenario : t.futureTitle || "Future City"} <br/>
          <span className="text-[var(--neon-green)] drop-shadow-[0_0_15px_rgba(45,204,112,0.5)]" style={{ color: simData ? (simData.scenario === 'Utopia' ? 'var(--neon-green)' : 'var(--alert-red)') : undefined }}>
            {simData ? "Timeline Loaded" : t.futureHighlight || "Simulation Ready"}
          </span>
        </h2>
        <p className="text-white/90 text-lg md:text-xl font-bold leading-relaxed mb-4 max-w-lg drop-shadow-md">
          {simData ? simData.description : t.futureDesc || "Calculate the future effects of pollution on any city in the world."}
        </p>
        <div className="bg-[#f39c12]/20 border border-[#f39c12]/50 text-[#f39c12] p-3 rounded-xl max-w-md mb-8 flex items-start gap-3 backdrop-blur-md">
           <span className="text-lg shrink-0 drop-shadow-md">⚠️</span>
           <p className="text-[10px] font-bold uppercase tracking-widest leading-relaxed text-white/90">This feature is currently in simulation mode. Accurate results require advanced or paid APIs. Full functionality will be available in future updates.</p>
        </div>

        {!simData ? (
          <div className="flex flex-col items-start gap-4">
            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-md rounded-xl px-4 p-2 border border-white/20">
              <Search className="w-5 h-5 text-white/50" />
              <input 
                type="text" 
                value={city} 
                onChange={(e) => setCity(e.target.value)} 
                placeholder="Enter city (e.g. Vijaynagar Indore)" 
                className="bg-white/10 dark:bg-black/40 border border-gray-300 dark:border-white/20 outline-none text-black dark:text-white font-bold tracking-wide caret-[var(--neon-green)] focus:bg-white/30 dark:focus:bg-white/10 w-full rounded-xl px-4 py-2 placeholder:text-gray-500 dark:placeholder:text-white/50"
              />
            </div>
            <button 
              onClick={handleSimulate}
              disabled={loading}
              className="group/btn relative flex w-max items-center justify-center gap-4 px-10 py-5 rounded-2xl font-black tracking-widest uppercase shadow-[0_0_20px_rgba(0,180,216,0.4)] bg-[var(--neon-blue)]/80 text-white backdrop-blur-md border border-[var(--neon-blue)]/50 hover:bg-[var(--neon-blue)] hover:-translate-y-1 transition-all"
            >
               <Globe2 className="w-6 h-6 shrink-0" />
               <span className="truncate">{loading ? "Simulating..." : t.exploreSim || "Enter Simulation"}</span>
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            <div className="bg-black/50 backdrop-blur-md border border-white/10 p-4 rounded-2xl max-w-sm flex items-center justify-between">
              <span className="text-white/50 font-bold uppercase tracking-widest text-xs">Simulated AQI</span>
              <span className="text-3xl font-black" style={{ color: simData.scenario === 'Utopia' ? 'var(--neon-green)' : 'var(--alert-red)' }}>{simData.aqi}</span>
            </div>
            <div className="flex gap-2 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-2 max-w-max">
              {['past', 'present', 'future'].map(s => (
                <button 
                  key={s} onClick={() => handleStampChange(s)}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl uppercase tracking-widest font-bold text-xs transition-all ${stamp === s ? 'bg-[var(--neon-blue)] text-white shadow-md' : 'text-white/50 hover:bg-white/10'}`}
                >
                  <Calendar className="w-4 h-4" /> {s}
                </button>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
  } catch (err) {
    return <div className="p-8 text-center text-[#f39c12] font-bold">Data unavailable (demo mode)</div>;
  }
});
