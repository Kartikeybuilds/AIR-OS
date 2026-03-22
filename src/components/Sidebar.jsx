import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { useTheme } from '../contexts/ThemeContext';
import { 
  Home, Activity, Sparkles, ShieldAlert, Clock, Trophy, Users,
  Globe2, Moon, Sun, Languages, Menu, X, BookOpen, User, Settings 
} from 'lucide-react';
import { motion } from 'framer-motion';

const navItems = [
  { id: 'home', icon: Home, labelKey: 'navHome' },
  { id: 'analytics', icon: Activity, labelKey: 'navAnalytics' },
  { id: 'prediction', icon: Sparkles, labelKey: 'navPrediction' },
  { id: 'safety', icon: ShieldAlert, labelKey: 'navSafety' },
  { id: 'history', icon: Clock, labelKey: 'navHistory' },
  { id: 'leaderboard', icon: Trophy, labelKey: 'navLeaderboard' },
  { id: 'learn', icon: BookOpen, labelKey: 'navLearn' },
  { id: 'future', icon: Globe2, labelKey: 'navFuture' },
];

const bottomNavItems = [
  { id: 'profile', icon: User, labelKey: 'navProfile' },
  { id: 'settings', icon: Settings, labelKey: 'navSettings' },
];

export default function Sidebar({ activeTab, setActiveTab }) {
  const { t, lang, setLang } = useLanguage();
  const { isDark, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  const toggleLanguage = () => {
    const sequence = ['en', 'hinglish', 'hi'];
    const idx = sequence.indexOf(lang);
    setLang(sequence[(idx + 1) % sequence.length]);
  };

  const handleNavClick = (id) => {
    setActiveTab(id);
    if (window.innerWidth < 1024) setIsOpen(false); // Only close on mobile
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-glassBg border-r border-glassBorder backdrop-blur-[40px] shadow-2xl z-50 relative">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-[var(--neon-blue)]/10 flex items-center justify-center border border-[var(--neon-blue)]/30 text-[var(--neon-blue)] box-glow-blue relative">
          <div className="absolute inset-0 bg-[var(--neon-blue)]/20 rounded-xl animate-ping opacity-20" />
          <Activity className="w-5 h-5 relative z-10" />
        </div>
        <div>
          <h1 className="text-2xl font-black tracking-widest bg-clip-text text-transparent bg-gradient-to-r from-[var(--neon-blue)] via-[var(--neon-purple)] to-[var(--neon-cyan)] bg-[length:200%_auto] animated-glow">
            {t.heroTitle} <span className="text-textColor">{t.heroSubtitle}</span>
          </h1>
        </div>
      </div>

      <nav className="flex-1 px-4 py-2 space-y-1 overflow-y-auto no-scrollbar">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 ${
                isActive 
                  ? 'bg-textColor/10 text-textColor shadow-[inset_0_0_20px_rgba(255,255,255,0.05)] border border-textColor/10 pointer-events-none' 
                  : 'text-textColor/60 hover:bg-textColor/5 hover:text-textColor'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-[var(--neon-blue)] drop-shadow-[0_0_8px_var(--neon-blue)]' : ''}`} />
              <span className={`font-medium text-sm ${isActive ? 'tracking-wider font-bold' : ''}`}>{t[item.labelKey] || (item.id.charAt(0).toUpperCase() + item.id.slice(1))}</span>
              {isActive && (
                <motion.div layoutId="sidebar-indicator" className="ml-auto w-1 h-5 bg-[var(--neon-blue)] rounded-full box-glow-blue" />
              )}
            </button>
          );
        })}
      </nav>

      <div className="px-4 py-4 space-y-1 border-t border-glassBorder/50">
        {bottomNavItems.map((item) => {
          const isActive = activeTab === item.id;
          const Icon = item.icon;
          return (
             <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-2 rounded-xl transition-all duration-300 ${isActive ? 'bg-textColor/10 text-textColor' : 'text-textColor/60 hover:bg-textColor/5'}`}
            >
              <Icon className="w-5 h-5" />
              <span className="font-medium text-sm">{t[item.labelKey] || (item.id.charAt(0).toUpperCase() + item.id.slice(1))}</span>
            </button>
          );
        })}
      </div>

      <div className="p-4 border-t border-glassBorder flex items-center justify-between">
        <button onClick={toggleTheme} className="p-3 rounded-xl bg-textColor/5 hover:bg-textColor/10 text-textColor transition-colors">
          {isDark ? <Sun className="w-5 h-5 text-[var(--alert-yellow)]" /> : <Moon className="w-5 h-5 text-[var(--neon-purple)]" />}
        </button>
        <button onClick={toggleLanguage} className="px-4 py-2 rounded-xl bg-textColor/5 hover:bg-textColor/10 text-textColor font-medium text-sm transition-colors border border-transparent hover:border-textColor/10 flex items-center gap-2">
          <Languages className="w-4 h-4 text-[var(--neon-green)] text-glow" />
          {lang === 'en' ? 'EN' : lang === 'hi' ? 'HI' : 'HIN'}
        </button>
      </div>
    </div>
  );

  return (
    <>
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-bg-color/90 backdrop-blur-xl border-b border-glassBorder z-50 flex items-center justify-between px-4">
        <h1 className="text-lg font-bold text-textColor">AIR OS</h1>
        <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-textColor">
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {isOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-black/60 backdrop-blur-sm" onClick={() => setIsOpen(false)}>
          <div className="absolute top-16 left-0 bottom-0 w-72 bg-bg-color shadow-2xl" onClick={e => e.stopPropagation()}>
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Desktop Sidebar - fixed, does not hide */}
      <div className="hidden lg:block fixed top-0 left-0 w-72 h-screen z-40 shadow-2xl">
        <SidebarContent />
      </div>
    </>
  );
}
