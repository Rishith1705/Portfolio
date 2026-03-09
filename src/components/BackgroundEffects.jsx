import React from 'react';
import { motion } from 'framer-motion';

const BackgroundEffects = () => {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
      {/* Dark mode base gradient */}
      <div className="absolute inset-0 bg-transparent transition-colors duration-500"></div>
      
      {/* Animated glowing orbs */}
      <motion.div 
        animate={{ 
          x: [0, 100, 0, -100, 0], 
          y: [0, 50, -50, -100, 0] 
        }}
        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        className="absolute top-[10%] left-[20%] w-[30rem] h-[30rem] bg-emerald-400/20 dark:bg-emerald-600/10 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[100px] opacity-70"
      />
      
      <motion.div 
        animate={{ 
          x: [0, -150, 0, 150, 0], 
          y: [0, 100, 50, -50, 0] 
        }}
        transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
        className="absolute top-[40%] right-[10%] w-[35rem] h-[35rem] bg-teal-400/20 dark:bg-teal-600/10 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[120px] opacity-60"
      />
      
      <motion.div 
        animate={{ 
          x: [0, 50, 150, -50, 0], 
          y: [0, -100, 0, 100, 0] 
        }}
        transition={{ repeat: Infinity, duration: 22, ease: "linear" }}
        className="absolute bottom-[10%] left-[30%] w-[40rem] h-[40rem] bg-cyan-400/20 dark:bg-cyan-600/10 rounded-full mix-blend-multiply dark:mix-blend-screen filter blur-[140px] opacity-50"
      />
      
      {/* Static subtle glows for anchoring */}
      <div className="absolute -top-[20%] -right-[10%] w-[40rem] h-[40rem] bg-emerald-500/10 dark:bg-emerald-500/5 rounded-full filter blur-[100px]" />
      <div className="absolute -bottom-[20%] -left-[10%] w-[40rem] h-[40rem] bg-teal-500/10 dark:bg-teal-500/5 rounded-full filter blur-[100px]" />
    </div>
  );
};

export default BackgroundEffects;
