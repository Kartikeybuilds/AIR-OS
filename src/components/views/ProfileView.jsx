import React, { useState, useRef } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Award, Leaf, Shield, Navigation, Activity, Camera, LogOut, Check, Edit2 } from 'lucide-react';
import { updateUserProfile } from '../../utils/firebaseMock';
import { motion } from 'framer-motion';

export default function ProfileView({ data, authUser, setAuthUser }) {
  const { t } = useLanguage();
  
  try {
    const [isEditing, setIsEditing] = useState(false);
    const [editName, setEditName] = useState(authUser?.name || "Guardian");
    
    const today = new Date();
    const [selectedMonth, setSelectedMonth] = useState(today.getMonth());
    const [selectedYear, setSelectedYear] = useState(today.getFullYear());
    const fileRef = useRef(null);

    const monthsDesc = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const yearsDesc = [2026, 2027, 2028];

    // Read live local XP and activity arrays
    const storedXP = JSON.parse(localStorage.getItem('AIR_OS_XP') || '{"score": 0, "awareness": 0, "searches": 0, "streak": 1}');
    const stats = { ...storedXP };

  const handleSave = () => {
    if (!authUser) return;
    const updated = updateUserProfile(authUser.uid, { name: editName });
    if (updated) setAuthUser(updated);
    setIsEditing(false);
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file && authUser && authUser.email) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const image = ev.target.result;
        const keyName = "profileImage_" + authUser.email;
        localStorage.setItem(keyName, image);
        
        const updated = { ...authUser, photo: image };
        localStorage.setItem("currentUser", JSON.stringify(updated));
        setAuthUser(updated);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setAuthUser(null);
  };
  
  const generateColor = (val) => {
    // Strict GitHub-style progression
    if (val === 0) return '#161b22';                   // Empty / dark box
    if (val === 1) return '#86efac';                   // Low (Light green)
    if (val === 2 || val === 3) return '#22c55e';      // Medium (Normal green)
    if (val >= 4) return '#14532d';                    // High (Dark green)
    return '#161b22';
  };

  const fallbackBadges = [
    { title: "Explorer", level: "Bronze", what: "Discover 5 cities", how: "Use search repeatedly", why: "Expand global awareness" },
    { title: "Defender", level: "Silver", what: "Log 10 Safe Routes", how: "Use Safety engine", why: "Promote health" },
    { title: "Guardian", level: "Gold", what: "Review 30 predictions", how: "Check forecast module", why: "Prepare for anomalies" },
    { title: "Elite", level: "Platinum", what: "Achieve 100 days streak", how: "Daily logins", why: "Maximum dedication" }
  ];
  const dbBadges = Array.isArray(t.profileBadges) && t.profileBadges.length >= 4 ? t.profileBadges : fallbackBadges;

  const currentAqi = data?.currentStatus?.aqi || 50;
  
  const getLevelTitle = (lvl) => {
    if (lvl >= 5) return "Eco Pro";
    if (lvl === 4) return "Air Warrior";
    if (lvl === 3) return "Eco Learner";
    if (lvl === 2) return "Explorer";
    return "Beginner";
  };

  const generateGrid = () => {
    const daysInMonth = new Date(selectedYear, selectedMonth + 1, 0).getDate();
    let activityData = JSON.parse(localStorage.getItem('AIR_OS_ACTIVITY') || "{}");
    
    return Array.from({ length: daysInMonth }, (_, i) => {
      const dayNum = i + 1;
      let val = 0;
      if (activityData[selectedYear] && activityData[selectedYear][selectedMonth]) {
         val = activityData[selectedYear][selectedMonth][dayNum] || 0;
      }
      return val;
    });
  };

  const heatmapData = generateGrid();

  const defaultAvatar = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='%23666'><path d='M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z'/></svg>";
  
  const profileDetails = { 
    username: authUser?.name || "User", 
    level: authUser?.level || Math.max(1, Math.floor(stats.streak / 7)), 
    totalPoints: authUser?.points || stats.score,
    photo: authUser?.email ? (localStorage.getItem("profileImage_" + authUser.email) || defaultAvatar) : defaultAvatar
  };

  // Elite Progressive Badge Condition Unlocking
  const expProg = Math.min(100, Math.floor((stats.searches / 20) * 100));
  const warProg = expProg === 100 ? Math.min(100, Math.floor((stats.score / 50) * 100)) : 0;
  const ecoProg = warProg === 100 ? Math.min(100, Math.floor((stats.streak / 7) * 100)) : 0;
  const grdProg = ecoProg === 100 ? Math.min(100, Math.floor((stats.awareness / 50) * 100)) : 0;

  const badges = [
    { title: "Explorer", level: "Tier 1", what: "Global Feature Usage", how: "20+ Target Searches", why: "Expand global awareness", icon: Navigation, color: "var(--neon-blue)", progress: expProg },
    { title: "Air Warrior", level: "Tier 2", what: "Safety Interactions", how: expProg === 100 ? "50+ Global XP" : "Unlock Explorer First", why: "Promote health routines", icon: Shield, color: "var(--neon-purple)", progress: warProg },
    { title: "Eco Pro", level: "Tier 3", what: "Consistent Usage", how: warProg === 100 ? "7-Day App Streak" : "Unlock Air Warrior First", why: "Maximum Dedication", icon: Activity, color: "#f39c12", progress: ecoProg },
    { title: "Guardian", level: "Elite", what: "Awareness Score", how: ecoProg === 100 ? "Score > 50 Points" : "Unlock Eco Pro First", why: "Make correct safety calls", icon: Leaf, color: "var(--neon-green)", progress: grdProg }
  ];

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* User Identity Column */}
        <div className="lg:col-span-1 space-y-6">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass-card p-8 flex flex-col items-center text-center relative overflow-hidden group border border-[var(--neon-blue)]/10">
            <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-b from-[var(--neon-blue)]/20 to-transparent z-0" />
            
            <div className="relative z-10 mb-4 group/photo">
              <div className="w-24 h-24 rounded-full border-4 border-[var(--neon-blue)]/50 overflow-hidden shadow-[0_0_20px_rgba(0,180,216,0.2)] p-1 bg-[var(--bg-color)]">
                <img src={profileDetails.photo} alt={profileDetails.username} className="w-full h-full object-cover rounded-full" />
              </div>
              <button onClick={() => fileRef.current?.click()} className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[var(--neon-blue)] text-white flex items-center justify-center opacity-0 group-hover/photo:opacity-100 transition-opacity border-2 border-[var(--bg-color)] hover:scale-110 active:scale-95 shadow-md">
                <Camera className="w-4 h-4" />
              </button>
              <input type="file" ref={fileRef} accept="image/*" className="hidden" onChange={handlePhotoUpload} />
            </div>

            {isEditing ? (
               <div className="flex items-center gap-2 mb-1 relative z-10 w-full">
                 <input type="text" value={editName} onChange={e => setEditName(e.target.value)} className="w-full bg-[var(--bg-color)] border border-[var(--neon-blue)] rounded-lg px-3 py-1 text-center font-black tracking-tight outline-none caret-[var(--neon-blue)] text-textColor focus:bg-[var(--bg-color)]/90" autoFocus />
                 <button onClick={handleSave} className="p-1.5 rounded-lg bg-[var(--neon-green)] text-black hover:brightness-110"><Check className="w-4 h-4" /></button>
               </div>
            ) : (
               <h3 className="text-2xl font-black mb-1 relative z-10 tracking-tight flex items-center justify-center gap-2 group/name">
                 {profileDetails.username}
                 <button onClick={() => setIsEditing(true)} className="text-textColor/30 hover:text-[var(--neon-blue)] opacity-0 group-hover/name:opacity-100 transition-opacity"><Edit2 className="w-4 h-4" /></button>
               </h3>
            )}
            
            <div className="bg-[var(--neon-purple)]/10 px-4 py-1.5 rounded-full border border-[var(--neon-purple)]/20 mb-6 relative z-10 flex items-center gap-3">
               <p className="text-xs text-[var(--neon-purple)] font-black tracking-widest uppercase">Level {profileDetails.level}: {getLevelTitle(profileDetails.level)}</p>
            </div>
            
            <div className="w-full pt-6 border-t border-textColor/10 relative z-10 space-y-4">
              <div className="flex justify-between items-center bg-[var(--bg-color)]/50 p-4 rounded-xl border border-textColor/5 shadow-sm">
                <span className="text-[10px] font-black uppercase tracking-widest text-textColor/50">{t.awarenessScore || "Awareness"}</span>
                <span className="text-lg font-black text-[var(--neon-green)] text-glow">{Math.round((stats.awareness / 100) * 10)} / 10</span>
              </div>
              <div className="flex justify-between items-center bg-[var(--bg-color)]/50 p-4 rounded-xl border border-textColor/5 shadow-sm">
                <span className="text-[10px] font-black uppercase tracking-widest text-textColor/50">Total XP</span>
                <span className="text-lg font-black text-[var(--neon-blue)]">{profileDetails.totalPoints.toLocaleString()}</span>
              </div>
            </div>

            <button onClick={handleLogout} className="mt-8 relative z-10 w-full py-3 rounded-xl border border-[var(--alert-red)]/30 text-[var(--alert-red)] text-xs font-black uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-[var(--alert-red)] hover:text-white transition-all">
              <LogOut className="w-4 h-4" /> Sign Out Session
            </button>
          </motion.div>
        </div>

        {/* GitHub Green Activity & Elite Badges */}
        <div className="lg:col-span-2 space-y-8">
          
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-card p-6 md:p-8">
            <div className="flex flex-col sm:flex-row justify-between sm:items-end mb-6 gap-4">
              <h3 className="text-sm font-black uppercase tracking-widest text-textColor/70 flex items-center gap-2">
                 <Activity className="w-5 h-5 text-[var(--neon-green)]" /> {t.activityMonth || "Activity Graph"}
               </h3>
               
               <div className="flex items-center gap-3 bg-[var(--bg-color)]/50 p-1.5 rounded-xl border border-textColor/10">
                 <select value={selectedYear} onChange={(e) => setSelectedYear(Number(e.target.value))} className="bg-transparent text-xs font-bold uppercase tracking-widest px-2 outline-none text-textColor cursor-pointer">
                    {yearsDesc.map(y => <option key={y} value={y} className="bg-black text-white">{y}</option>)}
                 </select>
                 <span className="w-px h-4 bg-textColor/20" />
                 <select value={selectedMonth} onChange={(e) => setSelectedMonth(Number(e.target.value))} className="bg-transparent text-xs font-bold uppercase tracking-widest px-2 outline-none text-textColor cursor-pointer">
                    {monthsDesc.map((m, idx) => <option key={m} value={idx} className="bg-black text-white">{m}</option>)}
                 </select>
               </div>
            </div>
            
             <div className="w-full overflow-x-auto hide-scrollbar border border-textColor/5 rounded-2xl bg-[var(--bg-color)]/50 p-6 shadow-inner relative">
               <div className="flex flex-col gap-1.5 min-w-[200px] overflow-visible">
                 <div className="grid grid-flow-col gap-[3px] auto-cols-max grid-rows-7">
                   {heatmapData.map((val, idx) => (
                     <div 
                       key={idx} 
                       className="w-3 h-3 rounded-[2px] transition-all duration-300 hover:scale-110 cursor-pointer hover:ring-1 ring-white/30"
                       style={{ 
                         backgroundColor: val > 0 ? generateColor(val) : '#161b22'
                       }}
                       title={`${val === 0 ? 'No' : val < 2 ? 'Low' : val < 4 ? 'Medium' : 'High'} activity on this day`}
                     />
                   ))}
                 </div>
               </div>
             </div>
             <div className="mt-4 flex justify-between items-center text-xs font-bold text-textColor/50">
               <span>Consistent app usage boosts your tier.</span>
               <div className="flex items-center gap-2">
                 <span>Less</span>
                 <div className="flex gap-[3px]">
                   {[0,1,2,4].map(v => (
                     <div key={v} className="w-3 h-3 rounded-[2px]" style={{ backgroundColor: generateColor(v) }} />
                   ))}
                 </div>
                 <span>More</span>
               </div>
             </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-6 md:p-8 relative overflow-visible shadow-sm">
            <h3 className="text-xs font-black uppercase tracking-widest text-textColor/50 mb-6 flex items-center gap-2 border-b border-textColor/5 pb-4">
              <Award className="w-4 h-4 text-[#f39c12]" /> {t.eliteUserBadges || "Elite User Badges"}
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               {badges.map((badge, idx) => {
                 const Icon = badge.icon || Award;
                 return (
                   <div key={idx} className={`relative flex items-center gap-4 p-5 rounded-2xl border transition-all duration-300 cursor-help group shadow-sm hover:shadow-md bg-[var(--bg-color)]/30 border-textColor/5 hover:border-textColor/10`}>
                     
                     <div className="absolute bottom-full mb-4 opacity-0 scale-95 pointer-events-none group-hover:opacity-100 group-hover:scale-100 transition-all duration-300 bg-[#111] border border-white/10 shadow-2xl rounded-xl p-5 z-50 w-64 left-1/2 -translate-x-1/2">
                        <div className="space-y-4">
                          <div>
                            <p className="text-[9px] font-black uppercase tracking-widest text-white/40 mb-1">Concept</p>
                            <p className="text-sm font-bold text-white">{badge.what}</p>
                          </div>
                          <div>
                            <p className="text-[9px] font-black uppercase tracking-widest text-white/40 mb-1">Requirement</p>
                            <p className="text-sm font-bold text-[var(--neon-green)]">{badge.how}</p>
                          </div>
                          <div>
                            <p className="text-[9px] font-black uppercase tracking-widest text-white/40 mb-1">Impact</p>
                            <p className="text-sm font-bold text-white">{badge.why}</p>
                          </div>
                        </div>
                     </div>

                     <div className="w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center relative shadow-sm" style={{ backgroundColor: `color-mix(in srgb, ${badge.color} 15%, transparent)`, color: badge.color }}>
                       <div className="absolute inset-0 rounded-2xl blur-md opacity-30 mix-blend-screen bg-white" style={{ backgroundColor: badge.color }} />
                       <Icon className={`w-6 h-6 relative z-10 text-glow`} />
                     </div>
                     
                     <div className="flex-1 w-full">
                       <div className="flex justify-between items-end mb-2">
                          <div>
                            <span className="text-sm font-black tracking-wide block" style={{ color: badge.color }}>{badge.title}</span>
                            <span className="text-[9px] font-black uppercase tracking-widest text-textColor/40">{badge.level}</span>
                          </div>
                          <span className="text-[10px] font-black" style={{ color: badge.progress === 100 ? 'var(--neon-green)' : 'var(--text-color)' }}>{badge.progress}%</span>
                       </div>
                       <div className="w-full h-1.5 rounded-full bg-textColor/10 overflow-hidden border border-textColor/5 shadow-inner">
                          <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${badge.progress}%`, backgroundColor: badge.progress === 100 ? 'var(--neon-green)' : badge.color, boxShadow: `0 0 8px ${badge.color}` }} />
                       </div>
                     </div>
                   </div>
                 );
               })}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
  } catch (err) {
    return <div className="p-8 text-center text-[var(--neon-blue)] font-bold">Data unavailable (demo mode)</div>;
  }
}
