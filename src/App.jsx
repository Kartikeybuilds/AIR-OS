import React, { useState, useEffect, Suspense, lazy } from 'react';
import ErrorBoundary from './components/ErrorBoundary';
const Sidebar = lazy(() => import('./components/Sidebar'));
const HomeView = lazy(() => import('./components/views/HomeView'));
const AnalyticsView = lazy(() => import('./components/views/AnalyticsView'));
const PredictionView = lazy(() => import('./components/views/PredictionView'));
const SafetyView = lazy(() => import('./components/views/SafetyView'));
const HistoryView = lazy(() => import('./components/views/HistoryView'));
const LeaderboardView = lazy(() => import('./components/views/LeaderboardView'));
const LearnView = lazy(() => import('./components/views/LearnView'));
const ProfileView = lazy(() => import('./components/views/ProfileView'));
const SettingsView = lazy(() => import('./components/views/SettingsView'));
const FutureView = lazy(() => import('./components/views/FutureView'));
const AIChatbot = lazy(() => import('./components/AIChatbot'));
const AuthView = lazy(() => import('./components/views/AuthView'));
import { generateRealisticData } from './utils/dataGenerator';
import { getUserProfile } from './utils/firebaseMock';
import { AnimatePresence, motion } from 'framer-motion';
import { useLanguage } from './contexts/LanguageContext';
import { MapPin } from 'lucide-react';

const Particles = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden">
      {Array.from({ length: 15 }).map((_, i) => {
        const isPink = i % 3 === 0;
        const isPurple = i % 3 === 1;
        const colorClass = isPink ? 'particle-pink' : isPurple ? 'particle-purple' : '';
        return (
          <div 
            key={i}
            className={`particle ${colorClass}`}
            style={{
              left: `${Math.random() * 100}vw`,
              animationDuration: `${20 + Math.random() * 30}s`,
              animationDelay: `${Math.random() * -30}s`,
              opacity: 0.2, // minimal and very light
              transform: `scale(${0.5 + Math.random() * 0.5})`
            }}
          />
        );
      })}
    </div>
  );
};

function App() {
  const [authUser, setAuthUser] = useState(null);
  const [activeTab, setActiveTab] = useState('home');
  const [appData, setAppData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const { t } = useLanguage();

  useEffect(() => {
    try {
      const storedAuth = JSON.parse(localStorage.getItem('currentUser'));
      if (storedAuth && storedAuth.email && !authUser) {
         setAuthUser(storedAuth);
      }
    } catch (e) {
      localStorage.removeItem('currentUser');
    }
  }, [authUser]);

  useEffect(() => {
    // Universal 3D Parallax Gyro Engine
    const handleMouseMove = (e) => {
      const target = e.target.closest('.glass-card');
      if (target && !('ontouchstart' in window)) { // Ignore parallax on touch devices
        const rect = target.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        // Strict mapping [-10 to +10 degrees] based on distance from focal center
        const rotateX = ((y - centerY) / centerY) * -10; 
        const rotateY = ((x - centerX) / centerX) * 10;
        
        target.style.setProperty('--rx', `${rotateX}deg`);
        target.style.setProperty('--ry', `${rotateY}deg`);
      }
    };

    // Reset gyro on mouse leave
    const handleMouseLeave = (e) => {
      const target = e.target.closest('.glass-card');
      if (target) {
        target.style.setProperty('--rx', `0deg`);
        target.style.setProperty('--ry', `0deg`);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseout', handleMouseLeave);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseout', handleMouseLeave);
    };
  }, []);

  useEffect(() => {
    try {
      const currentUser = JSON.parse(localStorage.getItem('currentUser'));
      if (currentUser && currentUser.email) {
        const customDp = localStorage.getItem("profileImage_" + currentUser.email);
        if (customDp) currentUser.photo = customDp;
        setAuthUser(currentUser);
      } else {
        localStorage.removeItem('currentUser');
      }
    } catch (e) {
      localStorage.removeItem('currentUser');
      setAuthUser(null);
    }
    window.scrollTo(0, 0);

    // INTELLIGENT ACTIVITY TRACKER ENGINE
    try {
       const today = new Date();
       const y = today.getFullYear();
       const m = today.getMonth();
       const d = today.getDate();
       
       let activityData = JSON.parse(localStorage.getItem('AIR_OS_ACTIVITY') || "{}");
       if (!activityData[y]) activityData[y] = {};
       if (!activityData[y][m]) activityData[y][m] = {};
       if (!activityData[y][m][d]) activityData[y][m][d] = 0;
       
       // Increment heat intensity per action
       activityData[y][m][d] = Math.min(10, activityData[y][m][d] + 1);
       localStorage.setItem('AIR_OS_ACTIVITY', JSON.stringify(activityData));

       // Increment passive Global XP
       let xpData = JSON.parse(localStorage.getItem('AIR_OS_XP') || '{"score": 5, "awareness": 10, "searches": 2, "streak": 1}');
       xpData.score += 2;
       if (activeTab === 'learn' || activeTab === 'analytics') xpData.awareness = Math.min(100, xpData.awareness + 1);
       if (activeTab === 'home' || activeTab === 'prediction') xpData.searches += 1;
       localStorage.setItem('AIR_OS_XP', JSON.stringify(xpData));

    } catch (err) { console.warn("Tracker write failed"); }

  }, [activeTab]);

  useEffect(() => {
    let isMounted = true;
    
    // ADD TIMEOUT FAILSAFE: Force loading to end after max 2 seconds
    const failsafe = setTimeout(() => {
      if (isMounted) {
        setIsLoading(false);
      }
    }, 2000);

    // DIRECT NAVIGATION FIX / MOCK DATA INSTANTLY
    generateRealisticData("Virtual City").then(data => {
      if (isMounted) {
         setAppData(prev => prev || data);
         setIsLoading(false);
         clearTimeout(failsafe);
      }
    }).catch(() => {
      if (isMounted) {
         setIsLoading(false);
      }
    });

    // Geolocation Engine in background (HANDLE API FAILURE)
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(async (position) => {
        try {
          const { latitude, longitude } = position.coords;
          const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`);
          if (!response.ok) throw new Error("API failed");
          const geoData = await response.json();
          // Precise local area extraction instead of generic global borders
          const address = geoData.address || {};
          const preciseLocation = address.neighbourhood || address.suburb || address.city_district || address.city || address.town || address.state || "Detected Zone";
          
          const baseAqi = Math.abs(Math.floor(latitude + longitude)) * 2 + 10;
          const data = await generateRealisticData(preciseLocation, baseAqi % 300);
          if (isMounted) {
            setAppData(data);
            setIsLoading(false);
          }
        } catch (e) {
          // Wrapped in try-catch to properly handle API failure
          if (isMounted) {
             setIsLoading(false);
          }
        }
      }, () => {
        if (isMounted) setIsLoading(false);
      }, { timeout: 4000 });
    } else {
      if (isMounted) setIsLoading(false);
    }

    return () => { 
      isMounted = false; 
      clearTimeout(failsafe);
    };
  }, []); // FIX useEffect LOOP (empty dependency array guarantees it runs only once upon login)

  if (!authUser) {
    return (
      <ErrorBoundary>
        <Suspense fallback={<div className="flex h-screen items-center justify-center font-bold">Loading...</div>}>
          <AuthView onLogin={(u) => {
            try {
              if (u && u.email) localStorage.setItem('currentUser', JSON.stringify(u));
            } catch (e) {
              console.warn("Storage failed");
            }
            setAuthUser(u);
          }} />
        </Suspense>
      </ErrorBoundary>
    );
  }

  // SAFE APP INITIALIZATION 
  // If data doesn't exist yet, we use a robust fallback instead of returning a loading screen.
  const safeData = appData || {
    locationName: "Virtual City",
    currentStatus: { aqi: 35, type: 'Excellent', pm25: 8, pm10: 15, temperature: 24, humidity: 40 },
    history: [], forecast: [], leaderboard: [],
    suggestions: { health: ["Enjoy the clean air"], action: ["Perfect day for outdoor running"] }
  };
  
  const isDangerous = safeData.currentStatus.aqi >= 200;

  const renderView = () => {
    switch (activeTab) {
      case 'home': return <HomeView data={safeData} setView={setActiveTab} />;
      case 'analytics': return <AnalyticsView data={safeData} />;
      case 'prediction': return <PredictionView data={safeData} />;
      case 'safety': return <SafetyView data={safeData} />;
      case 'history': return <HistoryView data={safeData} />;
      case 'leaderboard': return <LeaderboardView data={safeData.leaderboard} />;
      case 'learn': return <LearnView />;
      case 'profile': return <ProfileView data={safeData} authUser={authUser} setAuthUser={setAuthUser} />;
      case 'settings': return <SettingsView authUser={authUser} setAuthUser={setAuthUser} />;
      case 'future': return <FutureView />;
      default: return <div className="p-8">Work in progress</div>;
    }
  };

  return (
    <div className="flex h-screen relative overflow-hidden transition-colors duration-500">
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden mix-blend-screen bg-[var(--bg-color)]">
         {/* Faint radial glow behind main sections */}
         <div className="absolute top-1/4 left-1/4 w-[60vw] h-[60vw] bg-[radial-gradient(circle,var(--neon-purple)_0%,transparent_60%)] rounded-full blur-[150px] opacity-10" />
         
         {/* Soft gradient waves (purple -> blue -> cyan) */}
         <div className="absolute inset-0 bg-gradient-to-tr from-[var(--neon-purple)] via-[var(--neon-blue)] to-[var(--neon-cyan)] opacity-20 blur-[120px] mix-blend-screen" 
              style={{ animation: 'neonShift 20s ease-in-out infinite alternate' }} />
         
         {/* Subtle glowing fog effect */}
         <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,rgba(14,165,233,0.05)_50%,transparent_100%)] blur-[50px] mix-blend-screen" />
      </div>

      <Particles />

      {isDangerous && (
        <div className="fixed inset-0 pointer-events-none opacity-[0.15] bg-[var(--alert-red)] z-0 mix-blend-color animate-pulse" />
      )}

      {isDangerous && (
        <div className="fixed top-0 left-0 w-full bg-[var(--alert-red)]/20 border-b border-[var(--alert-red)]/50 text-[var(--alert-red)] py-1 px-4 text-center font-bold tracking-wide text-xs z-50 backdrop-blur-md">
          {t.emergencyAlert}
        </div>
      )}

      <ErrorBoundary>
        <Suspense fallback={null}>
          <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        </Suspense>
      </ErrorBoundary>

      <main className={`flex-1 lg:ml-72 flex flex-col h-screen overflow-y-auto relative z-10 p-4 sm:p-8 pb-24 lg:pb-8 scroll-smooth ${isDangerous ? 'pt-24 lg:pt-12' : 'pt-16 lg:pt-4'}`}>
        <header className="hidden lg:flex justify-between items-center mb-10 w-full max-w-6xl mx-auto pl-2">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-textColor">{t.navHome && t[`nav${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}`]}</h2>
            <div className="flex items-center gap-2 mt-1 text-sm text-textColor/60">
              <MapPin className="w-4 h-4 text-[var(--neon-blue)]" />
              <span className="capitalize font-medium tracking-wide">{safeData.locationName}</span>
              <span className="mx-2 opacity-50">•</span>
              <span className="capitalize">{new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</span>
            </div>
          </div>
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => setActiveTab('profile')}>
             <div className="flex flex-col text-right hidden sm:flex">
               <span className="text-[10px] font-black uppercase tracking-widest text-textColor/50 mb-0.5">Active Node</span>
               <span className="text-sm font-bold text-textColor leading-none">{authUser?.name || "Guardian"}</span>
             </div>
             <div className="w-12 h-12 rounded-full border border-[var(--neon-purple)]/50 p-0.5 overflow-hidden box-glow-purple hover:scale-105 transition-transform bg-[#111] shrink-0">
               <img src={authUser?.photo || "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23666'><path d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'/></svg>"} alt="Profile" className="w-full h-full object-cover rounded-full" />
             </div>
          </div>
        </header>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="w-full max-w-6xl mx-auto flex-1 flex flex-col"
          >
            <ErrorBoundary>
              <Suspense fallback={<div className="flex h-full items-center justify-center font-bold">Loading module...</div>}>
                {renderView()}
              </Suspense>
            </ErrorBoundary>
          </motion.div>
        </AnimatePresence>
      </main>

      <ErrorBoundary>
        <Suspense fallback={null}>
          <AIChatbot />
        </Suspense>
      </ErrorBoundary>
    </div>
  );
}

export default App;
