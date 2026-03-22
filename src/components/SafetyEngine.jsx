import React from 'react';
import { ShieldAlert, ExternalLink, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export default function SafetyEngine({ aqi }) {
  let safetyAdvice = {
    title: "Safe to go outside",
    msg: "The air is clear! Great time for a walk or outdoor activities.",
    color: "neonGreen",
    routesMsg: "All routes clear.",
    icon: "ShieldCheck"
  };

  if (aqi > 100 && aqi <= 200) {
    safetyAdvice = {
      title: "Limit outdoor exertion",
      msg: "Sensitive groups should wear a mask. Fine for short trips.",
      color: "alertYellow",
      routesMsg: "Use park routes instead of main roads.",
      icon: "ShieldAlert"
    };
  } else if (aqi > 200) {
    safetyAdvice = {
      title: "Avoid going out",
      msg: "Air quality is highly hazardous. Keep windows closed and use purifiers.",
      color: "alertRed",
      routesMsg: "Avoid heavily congested traffic zones.",
      icon: "ShieldAlert"
    };
  }

  const colorMap = {
    neonGreen: "text-neonGreen box-glow-green border-neonGreen/30 bg-neonGreen/10",
    alertYellow: "text-alertYellow box-glow-yellow border-alertYellow/30 bg-alertYellow/10",
    alertRed: "text-alertRed box-glow-red border-alertRed/30 bg-alertRed/10",
  };

  const styleClass = colorMap[safetyAdvice.color];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className={`glass-card p-6 col-span-12 lg:col-span-4 relative overflow-hidden`}
    >
      <div className={`absolute top-0 right-0 w-32 h-32 blur-[60px] opacity-20 rounded-full ${styleClass.split(' ')[0].replace('text-', 'bg-')}`} />

      <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
        <ShieldAlert className="w-5 h-5 text-neonBlue" />
        Personal Safety Engine
      </h2>

      <div className={`border ${styleClass.split(' ').slice(2).join(' ')} rounded-2xl p-5 mb-4 relative z-10`}>
        <h3 className={`font-bold text-lg mb-2 ${styleClass.split(' ')[0]} flex items-center gap-2`}>
          <div className={`w-2 h-2 rounded-full ${styleClass.split(' ')[0].replace('text-', 'bg-')} box-glow-yellow animate-pulse`} />
          {safetyAdvice.title}
        </h3>
        <p className="text-gray-300 text-sm leading-relaxed mb-4">
          {safetyAdvice.msg}
        </p>
        
        <div className="bg-black/30 rounded-lg p-3 border border-white/5 flex items-start gap-3">
          <MapPin className="w-4 h-4 text-neonBlue mt-0.5 shrink-0" />
          <p className="text-xs text-gray-400 font-medium">AI Route Suggestion: <span className="text-white">{safetyAdvice.routesMsg}</span></p>
        </div>
      </div>

      <button className="w-full py-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/10 flex items-center justify-center gap-2 text-sm font-semibold">
        View Safe Corridors
        <ExternalLink className="w-4 h-4" />
      </button>
    </motion.div>
  );
}
