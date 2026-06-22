'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cpu, Power, RefreshCw } from 'lucide-react';
import { useApp } from '@/context/AppContext';

export default function MainframeBootScreen({ onComplete }: { onComplete: () => void }) {
  const { themePreset } = useApp();
  const [progress, setProgress] = useState(0);

  const logs = [
    "Establishing quantum mainframe connection...",
    "Rebalancing state vector amplitudes...",
    "Mounting event repository nodes...",
    "Caching speaker profiles and workshop briefs...",
    "Synchronizing server environment...",
    "Warming up Aether core mainframe engine...",
    "Initiating holographic projection matrix...",
    "Techfest boot sequence completed successfully."
  ];

  // Derive log index directly from progress state during render time
  const segment = 100 / logs.length;
  const logIndex = Math.min(Math.floor(progress / segment), logs.length - 1);

  useEffect(() => {
    // Progress calculation
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        // Random incremental hops
        const increment = Math.floor(Math.random() * 8) + 4;
        return Math.min(prev + increment, 100);
      });
    }, 120);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      const wait = setTimeout(() => {
        onComplete();
      }, 700);
      return () => clearTimeout(wait);
    }
  }, [progress, onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#010103] text-white px-6 select-none"
    >
      <div className="w-full max-w-md flex flex-col items-center">
        {/* Animated Mainframe Shield Core */}
        <div className="relative mb-8 p-4">
          <div className="absolute inset-0 rounded-full border border-dashed border-cyan-500/10 animate-spin" style={{ animationDuration: '30s' }} />
          <div className={`absolute inset-0 rounded-full border border-double ${themePreset.border}/20 animate-spin`} style={{ animationDuration: '15s', animationDirection: 'reverse' }} />
          
          <motion.div
            animate={{ 
              scale: [1, 1.05, 1],
              opacity: [0.8, 1, 0.8]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className={`w-20 h-20 rounded-full bg-gradient-to-tr from-black to-slate-900 border border-slate-700/50 flex items-center justify-center shadow-lg ${themePreset.glow}`}
          >
            <Cpu className={`w-8 h-8 ${themePreset.text} animate-pulse`} />
          </motion.div>
        </div>

        {/* Title and Branding */}
        <div className="text-center mb-6">
          <h2 className="text-2xl font-mono tracking-widest font-semibold uppercase text-slate-100 flex items-center justify-center gap-2">
            <span>TECHFEST</span>
            <span className="text-xs px-2 py-0.5 rounded border border-cyan-500/30 text-cyan-400 font-mono">V26.6</span>
          </h2>
          <p className="text-xs text-slate-500 font-mono mt-1 uppercase tracking-wider">Quantum Operating System v3.5</p>
        </div>

        {/* Loading Bar Container */}
        <div className="w-full bg-slate-950 border border-slate-800 rounded-md p-1 mb-4 relative overflow-hidden backdrop-blur-md">
          {/* Progress fill */}
          <div 
            className={`h-4 rounded bg-gradient-to-r from-slate-900 to-cyan-950 border-r-2 ${themePreset.border} transition-all duration-150 ease-out`}
            style={{ 
              width: `${progress}%`,
              boxShadow: `0 0 15px ${themePreset.hex}40`
            }}
          />
          {/* Scanning glow passover */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full animate-pulse" />
        </div>

        {/* Live System Logging Stream */}
        <div className="w-full bg-slate-950/80 border border-slate-900 rounded p-4 font-mono text-[11px] leading-relaxed text-left flex flex-col justify-between h-28 overflow-hidden select-text text-slate-400">
          <div>
            <div className={`text-xs ${themePreset.text} font-bold mb-1 flex items-center gap-1.5`}>
              <RefreshCw className="w-3 h-3 animate-spin" />
              <span>SYS_MONITOR: BOOTING_PROCESS</span>
            </div>
            <p className="text-slate-300 font-medium tracking-tight animate-fade-in">&gt; {logs[logIndex]}</p>
          </div>
          <div className="flex justify-between items-center text-slate-500 border-t border-slate-900/80 pt-2 mt-2">
            <span>CORE_SYNC: RUNNING</span>
            <span className={`font-bold font-mono ${themePreset.text}`}>{progress}%</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
