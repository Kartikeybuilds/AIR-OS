import React from 'react';
import { Wind, Bell, Menu } from 'lucide-react';
import { motion } from 'framer-motion';

export default function DashboardHeader() {
  const date = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  });

  return (
    <motion.header 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex items-center justify-between backdrop-blur-md bg-glassBg border-b border-glassBorder p-4 rounded-2xl shadow-lg"
    >
      {/* Logo & Name */}
      <div className="flex items-center gap-3">
        <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-neonBlue/10 border border-neonBlue/50 box-glow-blue overflow-hidden">
          <Wind className="w-5 h-5 text-neonBlue" />
          <div className="absolute inset-0 bg-neonBlue/20 blur-xl animate-pulse" />
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-wider text-white">
            AIR <span className="text-neonBlue text-glow">OS</span>
          </h1>
          <p className="text-xs text-gray-400 font-medium">Personal Air Intelligence</p>
        </div>
      </div>

      {/* Center - Date (Hidden on small screens) */}
      <div className="hidden md:flex text-sm text-gray-300 font-medium px-4 py-1.5 rounded-full bg-white/5 border border-white/10">
        {date}
      </div>

      {/* Actions */}
      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded-full hover:bg-white/10 transition-colors">
          <Bell className="w-5 h-5 text-gray-300" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-neonBlue rounded-full box-glow-blue" />
        </button>
        <div className="hidden sm:block w-8 h-8 rounded-full border-2 border-neonPurple overflow-hidden box-glow-purple cursor-pointer">
          <img src="https://i.pravatar.cc/100?img=33" alt="User Profile" className="w-full h-full object-cover" />
        </div>
        <button className="md:hidden p-2">
          <Menu className="w-5 h-5 text-gray-300" />
        </button>
      </div>
    </motion.header>
  );
}
