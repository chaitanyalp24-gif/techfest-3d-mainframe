'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { motion } from 'motion/react';
import { Terminal, Shield, ArrowDown, Cpu, Network, Zap } from 'lucide-react';

export default function Hero() {
  const { themePreset, setTerminalOpen, setActiveSection } = useApp();

  const handleInitializeMainframe = () => {
    setTerminalOpen(true);
    // Smooth scroll down to Mainframe section to make it feel connected
    const element = document.getElementById('mainframe');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scroll探索 = () => {
    const element = document.getElementById('events');
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      id="hero" 
      className="min-h-screen flex flex-col justify-center items-center justify-items-center relative px-6 py-24 select-none"
    >
      {/* Absolute futuristic HUD layout markings */}
      <div className="absolute top-24 left-8 text-[10px] font-mono text-slate-600 hidden lg:block uppercase tracking-widest space-y-1">
        <div>SYS_NODE_LOC: [0.129, -12.98, 442.12]</div>
        <div>COORDINATES: CL-992-PORTAL</div>
      </div>
      <div className="absolute top-24 right-8 text-[10px] font-mono text-slate-600 hidden lg:block uppercase tracking-widest space-y-1 text-right">
        <div>FREQUENCY_SYNC: LOCK_OVR</div>
        <div>MAIN_MATRIX: OPERATIONAL</div>
      </div>

      <div className="w-full max-w-5xl mx-auto flex flex-col items-center justify-center text-center">
        {/* State Node Status Capsule */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-950/80 border border-slate-800/80 text-white font-mono text-[10px] uppercase tracking-widest mb-8"
        >
          <span className="flex h-2 w-2 relative">
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${themePreset.text === 'text-cyan-400' ? 'bg-cyan-400' : themePreset.text === 'text-violet-400' ? 'bg-violet-400' : themePreset.text === 'text-amber-400' ? 'bg-amber-400' : 'bg-emerald-400'}`}></span>
            <span className={`relative inline-flex rounded-full h-2 w-2 ${themePreset.text === 'text-cyan-400' ? 'bg-cyan-400' : themePreset.text === 'text-violet-400' ? 'bg-violet-400' : themePreset.text === 'text-amber-400' ? 'bg-amber-400' : 'bg-emerald-400'}`}></span>
          </span>
          <span className="text-slate-400">QUANTUM_SYS:</span>
          <span className={`font-bold ${themePreset.text}`}>{themePreset.name}</span>
        </motion.div>

        {/* Hero Title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative"
        >
          {/* Subtle cybernetic typography block */}
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-black font-sans tracking-tighter text-white uppercase relative">
            TECHFEST
          </h1>
          {/* Glow reflection behind */}
          <div className={`absolute inset-0 blur-3xl opacity-10 bg-gradient-to-r from-cyan-400 to-indigo-500 rounded-full scale-75 -z-10`} />
        </motion.div>

        {/* Futuristic Cyber Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="font-mono text-xs sm:text-sm text-slate-400 uppercase tracking-[0.25em] mt-6 max-w-2xl leading-relaxed text-center"
        >
          HYPER-SECURITY, BIO-INTERFACE ENGINEERING, & QUANTUM MAIN_CORE DISRUPTION CORNER.
        </motion.p>

        {/* Bento Grid Features row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-12 w-full max-w-3xl"
        >
          {[
            { icon: Cpu, name: "QUANTUM INFRA", desc: "Superposed logic compute grids" },
            { icon: Network, name: "AIT_MODELS", desc: "Decentralized Aether synapse" },
            { icon: Zap, name: "KINETIC COMBAT", desc: "Robotics & coding battlegrounds" }
          ].map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div 
                key={idx} 
                className="bg-slate-950/70 border border-slate-900 rounded-lg p-5 text-left flex flex-col justify-between hover:border-slate-800 transition-colors"
              >
                <IconComponent className={`w-5 h-5 mb-3 ${themePreset.text}`} />
                <div>
                  <h3 className="font-mono text-xs font-bold text-white tracking-widest uppercase">{item.name}</h3>
                  <p className="text-[11px] text-slate-500 mt-1">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </motion.div>

        {/* Action Trigger Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 mt-12 w-full max-w-md justify-center"
        >
          <button
            onClick={handleInitializeMainframe}
            className={`font-mono text-sm px-8 py-3.5 rounded bg-white text-black font-semibold flex items-center justify-center gap-2 hover:bg-slate-200 transition-all cursor-pointer`}
            id="hero-boot-mainframe"
          >
            <Terminal className="w-4 h-4" />
            <span>CONNECT SHELL ACCESS</span>
          </button>

          <button
            onClick={scroll探索}
            className="font-mono text-sm px-8 py-3.5 rounded bg-slate-950 border border-slate-800 text-white font-medium flex items-center justify-center gap-2 hover:border-slate-700 hover:bg-slate-900 transition-all cursor-pointer"
            id="hero-explore-events"
          >
            <span>DISCOVER MATRIX</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </button>
        </motion.div>
      </div>

      {/* Ambient bottom arrow locator */}
      <div 
        onClick={scroll探索}
        className="absolute bottom-10 flex flex-col items-center cursor-pointer opacity-40 hover:opacity-100 transition-opacity"
        id="hero-scroll-trigger"
      >
        <span className="font-mono text-[9px] tracking-widest uppercase mb-1.5 text-slate-500">INIT DATABASE EXPANSION</span>
        <ArrowDown className={`w-4 h-4 ${themePreset.text} animate-pulse`} />
      </div>
    </section>
  );
}
