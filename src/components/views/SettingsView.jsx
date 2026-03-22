import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useTheme } from '../../contexts/ThemeContext';
import { Settings, Moon, Sun, Languages, Bell, Eye, MapPin, Gauge, ShieldAlert } from 'lucide-react';
import { motion } from 'framer-motion';

import { updateUserProfile } from '../../utils/firebaseMock';

export default function SettingsView({ authUser, setAuthUser }) {
  const { t, lang, setLang } = useLanguage();
  const { isDark, toggleTheme } = useTheme();

  try {
    const handleToggle = (key) => {
    if (!authUser) return;
    const current = authUser.settings?.[key] ?? false;
    const updatedUser = updateUserProfile(authUser.uid, {
      settings: { ...authUser.settings, [key]: !current }
    });
    if (updatedUser) setAuthUser(updatedUser);
  };
  
  const settings = authUser?.settings || { alerts: true, gps: true, telemetry: false };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-12">
      <div className="text-center mb-10">
        <h2 className="text-4xl font-black flex items-center justify-center gap-4 tracking-tighter">
          <Settings className="w-10 h-10 text-[var(--neon-blue)] drop-shadow-[0_0_15px_var(--neon-blue)]" />
          {t.settingsTitle || "System Preferences"}
        </h2>
        <p className="text-textColor/60 mt-4 font-medium text-base">Fine-tune your personal intelligence matrix.</p>
      </div>

      <div className="space-y-6">
        
        {/* Module: Core Display */}
        <div className="glass-card p-2 rounded-3xl border border-textColor/5 overflow-hidden">
          <h3 className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-textColor/40 bg-textColor/5 border-b border-textColor/5">Display & Language</h3>
          
          {/* Theme */}
          <div className="flex items-center justify-between p-6 hover:bg-textColor/[0.02] transition-colors border-b border-textColor/5">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-[var(--neon-purple)]/10 text-[var(--neon-purple)] border border-[var(--neon-purple)]/20 shadow-inner">
                {isDark ? <Moon className="w-6 h-6" /> : <Sun className="w-6 h-6" />}
              </div>
              <div>
                <h3 className="text-lg font-bold tracking-wide">{t.themeToggle || "Theme Toggle"}</h3>
                <p className="text-sm text-textColor/50 font-medium hidden sm:block">Switch between deep dark OLED and glass light UI.</p>
              </div>
            </div>
            
            <button 
              onClick={toggleTheme}
              className={`w-16 h-8 rounded-full transition-colors relative shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)] ${isDark ? 'bg-[var(--neon-purple)]' : 'bg-textColor/20'}`}
            >
              <div className={`w-6 h-6 rounded-full bg-white absolute top-1 transition-transform shadow-md ${isDark ? 'translate-x-9' : 'translate-x-1'}`} />
            </button>
          </div>

          {/* Language */}
          <div className="flex items-center justify-between p-6 hover:bg-textColor/[0.02] transition-colors">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-[var(--neon-blue)]/10 text-[var(--neon-blue)] border border-[var(--neon-blue)]/20 shadow-inner">
                <Languages className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold tracking-wide">{t.langToggle || "Localization"}</h3>
                <p className="text-sm text-textColor/50 font-medium hidden sm:block">Choose your native system dialect.</p>
              </div>
            </div>
            
            <button 
              onClick={() => {
                const sequence = ['en', 'hinglish', 'hi'];
                setLang(sequence[(sequence.indexOf(lang) + 1) % sequence.length]);
              }}
              className={`px-6 py-3 rounded-xl text-sm font-black uppercase tracking-widest transition-all border shadow-lg ${lang === 'en' ? 'bg-[var(--neon-green)]/10 text-[var(--neon-green)] border-[var(--neon-green)]/30 hover:bg-[var(--neon-green)]/20' : lang === 'hi' ? 'bg-[var(--alert-yellow)]/10 text-[var(--alert-yellow)] border-[var(--alert-yellow)]/30 hover:bg-[var(--alert-yellow)]/20' : 'bg-[var(--neon-blue)]/10 text-[var(--neon-blue)] border-[var(--neon-blue)]/30 hover:bg-[var(--neon-blue)]/20'}`}
            >
              {lang === 'en' ? 'Eng' : lang === 'hi' ? 'Hindi' : 'Hing'}
            </button>
          </div>
        </div>

        {/* Module: Security & Alerts */}
        <div className="glass-card p-2 rounded-3xl border border-textColor/5 overflow-hidden">
          <h3 className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-textColor/40 bg-textColor/5 border-b border-textColor/5">Security & Telemetry</h3>
          
          {/* Notifications */}
            <div onClick={() => handleToggle('alerts')} className="flex items-center justify-between p-6 hover:bg-textColor/[0.02] transition-colors border-b border-textColor/5 cursor-pointer">
              <div className="flex items-center gap-5">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border shadow-inner relative overflow-hidden transition-colors ${settings.alerts ? 'bg-[var(--alert-red)]/10 text-[var(--alert-red)] border-[var(--alert-red)]/20' : 'bg-textColor/5 text-textColor/40 border-textColor/10'}`}>
                  {settings.alerts && <div className="absolute top-0 right-0 w-8 h-8 bg-[var(--alert-red)] blur-2xl opacity-50 animate-pulse" />}
                  <ShieldAlert className="w-6 h-6 relative z-10" />
                </div>
                <div>
                  <h3 className="text-lg font-bold tracking-wide">Emergency Push Alerts</h3>
                  <p className="text-sm text-textColor/50 font-medium hidden sm:block">Critical AQI warnings sent directly to device.</p>
                </div>
              </div>
              <button className={`w-16 h-8 rounded-full transition-colors relative shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)] ${settings.alerts ? 'bg-[var(--alert-red)]' : 'bg-textColor/20'}`}>
                <div className={`w-6 h-6 rounded-full bg-white absolute top-1 transition-transform shadow-md ${settings.alerts ? 'translate-x-9' : 'translate-x-1'}`} />
              </button>
            </div>

          {/* Location Tracking Protocol */}
            <div onClick={() => handleToggle('gps')} className="flex items-center justify-between p-6 hover:bg-textColor/[0.02] transition-colors border-b border-textColor/5 cursor-pointer">
              <div className="flex items-center gap-5">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border shadow-inner relative transition-colors ${settings.gps ? 'bg-[var(--neon-green)]/10 text-[var(--neon-green)] border-[var(--neon-green)]/20' : 'bg-textColor/5 text-textColor/40 border-textColor/10'}`}>
                  <MapPin className="w-6 h-6 relative z-10" />
                </div>
                <div>
                  <h3 className="text-lg font-bold tracking-wide">Live GPS Synchronization</h3>
                  <p className="text-sm text-textColor/50 font-medium hidden sm:block">Background tracking for hyperspecific predictions.</p>
                </div>
              </div>
              <button className={`w-16 h-8 rounded-full transition-colors relative shadow-[inset_0_2px_4px_rgba(0,0,0,0.5)] ${settings.gps ? 'bg-[var(--neon-green)]' : 'bg-textColor/20'}`}>
                <div className={`w-6 h-6 rounded-full bg-white absolute top-1 transition-transform shadow-md ${settings.gps ? 'translate-x-9' : 'translate-x-1'}`} />
              </button>
            </div>

          {/* Hardware & Data Privacy */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between p-6 hover:bg-textColor/[0.02] transition-colors gap-4">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl flex items-center justify-center bg-textColor/5 text-textColor/70 border border-textColor/10 shadow-inner">
                <Gauge className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold tracking-wide">Sensor Telemetry</h3>
                <p className="text-sm text-textColor/50 font-medium">Contribute your secure data to the global grid.</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button className="px-5 py-2.5 rounded-xl bg-[var(--bg-color)] shadow-md border border-textColor/10 text-xs font-bold uppercase tracking-widest transition-colors hover:text-[var(--neon-blue)]">Configure</button>
            </div>
          </div>
          
        </div>

      </div>
    </div>
  );
  } catch (err) {
    return <div className="p-8 text-center text-[#f39c12] font-bold">Data unavailable (demo mode)</div>;
  }
}
