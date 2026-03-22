import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Activity, AlertCircle, HeartPulse, ChevronRight, Gamepad2, RotateCcw } from 'lucide-react';
import { motion } from 'framer-motion';

// --- SNAKE GAME LOGIC ---
const GRID_SIZE = 15;
const INITIAL_SPEED = 150;

const createInitialSnake = () => [[7, 7], [7, 6], [7, 5]];
const generateFood = (snake) => {
  let newFood;
  while (true) {
    newFood = [Math.floor(Math.random() * GRID_SIZE), Math.floor(Math.random() * GRID_SIZE)];
    // eslint-disable-next-line no-loop-func
    if (!snake.some(segment => segment[0] === newFood[0] && segment[1] === newFood[1])) {
      break;
    }
  }
  return newFood;
};

export default React.memo(function HomeView({ data, setView }) {
  const { t } = useLanguage();
  
  try {
    const aqi = data?.currentStatus?.aqi || 50;

    const getAqiConfig = (aqiLevel) => {
    if (aqiLevel <= 50) return {
      color: 'var(--neon-green)', bgColor: 'bg-[var(--neon-green)]/10', glow: 'var(--neon-green)',
      status: t.safe || "Safe", desc: "The air is very clean today."
    };
    if (aqiLevel <= 150) return {
      color: '#f39c12', bgColor: 'bg-[#f39c12]/10', glow: '#f39c12',
      status: t.moderate || "Moderate", desc: "It is slightly polluted."
    };
    return {
      color: 'var(--alert-red)', bgColor: 'bg-[var(--alert-red)]/10', glow: 'var(--alert-red)',
      status: t.dangerous || "High Risk", desc: "The air is deeply polluted."
    };
  };

  const config = getAqiConfig(aqi);

  const actionAdvice = data?.currentStatus?.safetySuggestion || (aqi <= 50 
    ? "It is completely safe to exercise outside today."
    : aqi <= 150 
      ? "Sensitive groups should limit heavy exercise."
      : "You must wear an N95 mask to step outside.");

  const isWorsening = (data?.forecast?.hourly?.[1]?.aqi || 0) > aqi;
  const trendAdvice = isWorsening ? (t.worseningTrend || "Pollution is predicted to rise soon.") : (t.improvingTrend || "Air quality is improving.");
  const TrendIcon = isWorsening ? AlertCircle : Activity;

  // --- SNAKE GAME STATE ---
  const [playingGame, setPlayingGame] = useState(false);
  const [snake, setSnake] = useState(createInitialSnake());
  const [food, setFood] = useState([3, 3]);
  const [direction, setDirection] = useState([0, 1]); 
  const [gameScore, setGameScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const gameRef = useRef(null);

  const handleKeyPress = useCallback((e) => {
    if (!playingGame) return;
    switch (e.key) {
      case 'ArrowUp': if (direction[0] !== 1) setDirection([-1, 0]); break;
      case 'ArrowDown': if (direction[0] !== -1) setDirection([1, 0]); break;
      case 'ArrowLeft': if (direction[1] !== 1) setDirection([0, -1]); break;
      case 'ArrowRight': if (direction[1] !== -1) setDirection([0, 1]); break;
      default: break;
    }
  }, [direction, playingGame]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [handleKeyPress]);

  useEffect(() => {
    if (!playingGame || gameOver) return;
    
    const moveSnake = () => {
      setSnake(prev => {
        const head = [prev[0][0] + direction[0], prev[0][1] + direction[1]];
        if (head[0] < 0 || head[0] >= GRID_SIZE || head[1] < 0 || head[1] >= GRID_SIZE) {
          setGameOver(true); return prev;
        }
        if (prev.some(segment => segment[0] === head[0] && segment[1] === head[1])) {
          setGameOver(true); return prev;
        }

        const newSnake = [head, ...prev];
        if (head[0] === food[0] && head[1] === food[1]) {
          setGameScore(s => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }
        return newSnake;
      });
    };

    const interval = setInterval(moveSnake, Math.max(50, INITIAL_SPEED - (gameScore * 0.5)));
    return () => clearInterval(interval);
  }, [playingGame, gameOver, direction, food, gameScore]);

  const startGame = () => {
    setSnake(createInitialSnake()); setDirection([0, 1]); setFood(generateFood(createInitialSnake()));
    setGameScore(0); setGameOver(false); setPlayingGame(true);
  };

  return (
    <div className="space-y-8 pb-12">
      <motion.div initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} className="glass-card relative overflow-hidden p-8 md:p-14">
        <div className={`absolute top-0 right-0 w-[500px] h-[500px] opacity-10 blur-[100px] -translate-y-1/2 translate-x-1/3 rounded-full pointer-events-none z-0`} style={{ backgroundColor: config.glow }} />

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
           
           <div className="flex-1 text-center md:text-left">
             <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-textColor/10 bg-[var(--bg-color)]/80 backdrop-blur-md mb-8 shadow-sm">
                <span className="w-2.5 h-2.5 rounded-full animate-pulse" style={{ backgroundColor: config.color, boxShadow: `0 0 10px ${config.color}` }} />
                <span className="text-[10px] font-black uppercase tracking-widest text-textColor/70">Live City Data</span>
             </div>
             
             <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-4 animated-glow" style={{ color: config.color, textShadow: `0 0 40px color-mix(in srgb, ${config.color} 80%, transparent)` }}>{aqi}</h1>
             <h2 className="text-3xl md:text-5xl font-black mb-2 tracking-tight text-textColor">{config.status}</h2>
             <p className="text-lg md:text-xl font-medium text-textColor/70 mb-8">{config.desc}</p>
           </div>

           <div className="flex-1 flex flex-col gap-4 w-full">
             
             <div onClick={() => setView('safety')} className="glass-card cursor-pointer p-6 flex items-start gap-4">
                <div className="p-3 bg-[var(--neon-blue)]/10 rounded-xl text-[var(--neon-blue)]">
                 <HeartPulse className="w-6 h-6" />
               </div>
               <div>
                 <h3 className="text-[10px] font-black uppercase tracking-widest text-textColor/50 mb-1">{t.healthSuggestion || "What to do today"}</h3>
                 <p className="text-sm sm:text-base font-bold text-textColor/90 leading-tight">{actionAdvice}</p>
                 <button className="text-[10px] sm:text-xs font-black text-[var(--neon-blue)] mt-3 flex items-center uppercase tracking-widest">
                    View Full Safety Guide <ChevronRight className="w-3 h-3 ml-1" />
                 </button>
               </div>
             </div>

             <div onClick={() => setView('analytics')} className="glass-card cursor-pointer p-6 flex items-start gap-4">
                <div className="p-3 bg-[#f39c12]/10 rounded-xl text-[#f39c12]">
                 <TrendIcon className="w-6 h-6" />
               </div>
               <div>
                 <h3 className="text-[10px] font-black uppercase tracking-widest text-textColor/50 mb-1">{t.miniInsights || "Pollution Trend"}</h3>
                 <p className="text-sm sm:text-base font-bold text-textColor/90 leading-tight">{trendAdvice}</p>
                 <button className="text-[10px] sm:text-xs font-black text-[#f39c12] mt-3 flex items-center uppercase tracking-widest">
                    See Detailed Analytics <ChevronRight className="w-3 h-3 ml-1" />
                 </button>
               </div>
             </div>

           </div>
        </div>
      </motion.div>

      {/* V8 Advanced Mini Game: Air Snake mapped to t.key */}
      <div className="glass-card overflow-hidden p-6 sm:p-8 relative flex flex-col items-center justify-center min-h-[300px]" ref={gameRef}>
        {!playingGame ? (
          <div className="text-center z-10 w-full max-w-sm py-4">
             <div className="w-16 h-16 rounded-3xl bg-[var(--neon-blue)]/10 text-[var(--neon-blue)] border border-[var(--neon-blue)]/20 flex items-center justify-center mx-auto mb-6 shadow-inner rotate-3">
               <Gamepad2 className="w-8 h-8" />
             </div>
             <h3 className="text-2xl font-black tracking-tight mb-2">{t.clearSmog}</h3>
             <p className="text-sm font-medium text-textColor/60 mb-8 leading-relaxed">{t.pilotDrone}</p>
             <button onClick={startGame} className="w-full py-4 rounded-xl bg-[var(--neon-blue)] text-white font-black uppercase tracking-widest shadow-[0_0_20px_rgba(0,180,216,0.3)] hover:brightness-110 hover:scale-[1.02] transition-all active:scale-95">
                {t.playSnake}
             </button>
          </div>
        ) : (
          <div className="w-full text-center z-10 max-w-md mx-auto">
             <div className="flex justify-between items-end mb-4 px-2">
               <div className="text-left">
                  <span className="text-[10px] font-black uppercase tracking-widest text-[#00b4d8] block mb-1">{t.co2Cleared}</span>
                  <span className="text-3xl font-black text-textColor leading-none">{gameScore} <span className="text-sm text-textColor/40">pts</span></span>
               </div>
               <button onClick={() => setPlayingGame(false)} className="text-[10px] bg-textColor/5 hover:bg-textColor/10 px-4 py-2 rounded-lg uppercase font-bold tracking-widest text-textColor/60 transition-colors">
                  {t.exitGame}
               </button>
             </div>
             
             <div className="relative w-full aspect-square bg-[#0a0a0a] rounded-xl border-2 border-textColor/10 overflow-hidden shadow-inner flex flex-col items-center justify-center" style={{ backgroundImage: `radial-gradient(circle at center, rgba(0,180,216,0.05) 0%, transparent 70%)` }}>
               
               {gameOver ? (
                 <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="absolute inset-0 z-20 bg-black/80 backdrop-blur-sm flex flex-col items-center justify-center p-6 text-white text-center">
                    <AlertCircle className="w-12 h-12 text-[var(--alert-red)] mb-4" />
                    <h4 className="text-3xl font-black mb-2 text-white">{t.sysFailure}</h4>
                    <p className="text-white/60 text-sm font-medium mb-8">{t.droneCrashed}</p>
                    <button onClick={startGame} className="flex items-center gap-3 w-full justify-center py-4 bg-[var(--neon-green)] text-black rounded-xl font-black uppercase tracking-widest hover:brightness-110 shadow-[0_0_20px_rgba(45,204,112,0.3)] focus:outline-none">
                      <RotateCcw className="w-5 h-5 border-2 border-black rounded-full p-0.5" /> {t.retryMission}
                    </button>
                 </motion.div>
               ) : (
                 <div className="relative w-full h-full p-2 grid" style={{ gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`, gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)` }}>
                    <div className="rounded-full bg-[var(--alert-yellow)] shadow-[0_0_10px_#f39c12] animate-pulse" style={{ gridColumnStart: food[1] + 1, gridRowStart: food[0] + 1, transform: 'scale(0.8)' }} />
                    {snake.map((segment, i) => (
                      <div key={i} className={`rounded-sm ${i === 0 ? 'bg-[var(--neon-cyan)] shadow-[0_0_10px_rgba(0,180,216,0.8)] z-10' : 'bg-[var(--neon-blue)] opacity-80'}`} style={{ gridColumnStart: segment[1] + 1, gridRowStart: segment[0] + 1, margin: '1px' }} />
                    ))}
                 </div>
               )}
             </div>
             
             <p className="text-[10px] text-textColor/40 uppercase font-bold tracking-widest mt-4">{t.useArrows}</p>
          </div>
        )}
      </div>
    </div>
  );
  } catch (err) {
    return <div className="p-8 text-center text-[var(--alert-red)] font-bold">Data unavailable (demo mode)</div>;
  }
});
