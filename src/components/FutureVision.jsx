import React from 'react';
import { motion } from 'framer-motion';

export default function FutureVision() {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="glass-card rounded-3xl overflow-hidden relative min-h-[300px] flex items-center p-8 lg:p-12 border-neonBlue/20 box-glow-blue"
    >
      {/* Background Image Placeholder (Uses a futuristic gradient as fallback) */}
      <div 
        className="absolute inset-0 z-0 opacity-40 mix-blend-screen scale-105"
        style={{
          background: 'linear-gradient(to right, rgba(0, 238, 255, 0.2), rgba(166, 0, 255, 0.2)), url("https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(2px) contrast(1.2)'
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-darkBg via-darkBg/80 to-transparent z-0" />
      
      <div className="relative z-10 max-w-xl">
        <h2 className="text-3xl font-bold mb-4 tracking-tight">
          A Glimpse of the <span className="text-neonBlue text-glow">Future</span>
        </h2>
        <p className="text-gray-300 leading-relaxed mb-8">
          AI generated projection: If we reduce our urban emissions by 40% over the next decade, 
          your city could look like this. Clear skies, abundant greenery, and sustainable architecture. 
          Every choice makes a difference.
        </p>
        <button className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold transition-all backdrop-blur-md box-glow-blue">
          Explore the Simulation
        </button>
      </div>

      <div className="absolute bottom-4 right-4 z-10">
        <span className="text-[10px] uppercase font-mono tracking-widest text-neonBlue/70 border border-neonBlue/20 bg-black/40 px-2 py-1 rounded">
          AI CONCEPT GENERATION
        </span>
      </div>
    </motion.div>
  );
}
