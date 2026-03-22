import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Users, MessageSquare, Heart, Share2, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function CommunityView() {
  const { t } = useLanguage();

  const posts = [
    { id: 1, user: "EcoWarrior99", role: "Guardian", location: "Delhi", time: "2h ago", content: "Just planted 5 trees in my neighborhood! 🌳 The air already feels fresher. #CleanAir #ActNow", likes: 45, comments: 12 },
    { id: 2, user: "CityBreather", role: "Explorer", location: "Mumbai", time: "4h ago", content: "Air quality is terrible today. Make sure to wear your N95 masks if you're stepping outside! 😷", likes: 120, comments: 34 },
    { id: 3, user: "GreenFuture", role: "Eco Pro", location: "Bangalore", time: "1d ago", content: "Does anyone have recommendations for good indoor plants that filter out VOCs?", likes: 89, comments: 56 }
  ];

  try {
    return (
      <div className="space-y-8 max-w-4xl mx-auto pb-12">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-black flex items-center justify-center gap-3 tracking-tighter mb-3">
            <Users className="w-8 h-8 text-[#f39c12]" />
            {t.communityHub || "Community Feed"}
          </h2>
          <p className="text-textColor/60 font-medium text-lg">Connect, share, and protect the environment together.</p>
        </div>

        <div className="glass-card p-6 mb-8 border border-textColor/10 focus-within:border-[var(--neon-blue)]/50 transition-colors">
          <textarea 
            className="w-full bg-transparent outline-none resize-none font-medium placeholder:text-textColor/30 text-textColor" 
            placeholder="Share an update, ask a question, or report pollution..."
            rows={3}
          />
          <div className="flex justify-end mt-4">
            <button className="px-6 py-2 bg-[var(--neon-blue)] text-white font-bold rounded-xl tracking-widest uppercase hover:bg-[#0096c7] transition-colors shadow-lg">
              Post
            </button>
          </div>
        </div>

        <div className="bg-[#f39c12]/10 border border-[#f39c12]/30 text-[#f39c12] p-4 rounded-xl mb-6 flex items-center gap-3 backdrop-blur-md shadow-sm w-full">
           <AlertCircle className="w-6 h-6 shrink-0" />
           <p className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest leading-relaxed text-textColor/90">This feed is in simulation mode. Backend user syncing is disabled. Full live social features will be enabled in future updates.</p>
        </div>

        <div className="space-y-6">
          {posts.map((post, idx) => (
            <motion.div 
              key={post.id} 
              initial={{ opacity: 0, y: 15 }} 
              animate={{ opacity: 1, y: 0 }} 
              transition={{ delay: idx * 0.1 }}
              className="glass-card p-6 border border-textColor/5 hover:bg-textColor/[0.02] transition-colors shadow-sm"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-textColor/10 flex items-center justify-center font-black text-lg text-textColor/50">
                    {post.user.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-textColor flex items-center gap-2">
                       {post.user}
                       <span className="text-[9px] px-2 py-0.5 rounded-full bg-[var(--neon-green)]/10 text-[var(--neon-green)] border border-[var(--neon-green)]/20 uppercase tracking-widest">{post.role}</span>
                    </h4>
                    <p className="text-[10px] text-textColor/50 tracking-wide">{post.location} • {post.time}</p>
                  </div>
                </div>
              </div>
              
              <p className="text-sm font-medium leading-relaxed text-textColor/90 mb-6">{post.content}</p>
              
              <div className="flex items-center gap-6 border-t border-textColor/5 pt-4">
                <button className="flex items-center gap-2 text-textColor/50 hover:text-[var(--alert-red)] transition-colors text-xs font-bold">
                  <Heart className="w-4 h-4" /> {post.likes}
                </button>
                <button className="flex items-center gap-2 text-textColor/50 hover:text-[var(--neon-blue)] transition-colors text-xs font-bold">
                  <MessageSquare className="w-4 h-4" /> {post.comments}
                </button>
                <button className="flex items-center gap-2 text-textColor/50 hover:text-[var(--neon-green)] transition-colors text-xs font-bold ml-auto">
                  <Share2 className="w-4 h-4" /> Share
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    );
  } catch (err) {
    return <div className="p-8 text-center text-[#f39c12] font-bold">Data unavailable (demo mode)</div>;
  }
}
