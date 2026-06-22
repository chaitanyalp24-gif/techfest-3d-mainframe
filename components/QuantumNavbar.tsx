'use client';

import React from 'react';
import { useApp, THEME_PRESETS } from '@/context/AppContext';
import { motion } from 'motion/react';
import { Terminal, Shield, Sparkles, Server, Flame, Info, HelpCircle } from 'lucide-react';

export default function QuantumNavbar() {
  const { activeSection, setActiveSection, themePreset, themePresetKey, setThemePresetKey, setTerminalOpen, terminalOpen } = useApp();

  const navItems = [
    { id: 'hero', label: 'Mainframe', icon: Shield },
    { id: 'events', label: 'Events', icon: Flame },
    { id: 'workshops', label: 'Workshops', icon: Sparkles },
    { id: 'about', label: 'About', icon: Info },
    { id: 'mainframe', label: 'Aether Core', icon: Server },
    { id: 'faq', label: 'Help', icon: HelpCircle },
  ];

  const handleScrollTo = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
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
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#010103]/60 backdrop-blur-md border-b border-white/5 px-6 py-4 transition-all duration-300">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Futuristic Techfest Logo */}
        <div 
          onClick={() => handleScrollTo('hero')}
          className="flex items-center gap-2 cursor-pointer group"
          id="navbar-logo"
        >
          <div className={`w-8 h-8 rounded border flex items-center justify-center transition-all duration-500 bg-slate-950/80 ${themePreset.border}/40 group-hover:${themePreset.border} shadow-sm group-hover:shadow-[0_0_12px_rgba(6,182,212,0.3)]`}>
            <span className={`text-sm font-bold font-mono tracking-tight transition-colors duration-300 ${themePreset.text}`}>T</span>
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-sm tracking-widest font-semibold text-white group-hover:text-cyan-400 transition-colors uppercase">TECHFEST</span>
            <span className="font-mono text-[9px] tracking-tight text-slate-500 uppercase">SYS_PORTAL</span>
          </div>
        </div>

        {/* Central Translucent Section Selectors */}
        <nav className="hidden md:flex items-center gap-1.5 bg-slate-950/40 p-1 rounded-full border border-white/5 backdrop-blur-lg">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isCurrent = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleScrollTo(item.id)}
                className={`relative px-4 py-2 rounded-full font-mono text-xs tracking-wider uppercase transition-all duration-300 flex items-center gap-2 ${
                  isCurrent ? 'text-white font-medium' : 'text-slate-400 hover:text-slate-200'
                }`}
                id={`nav-link-${item.id}`}
              >
                {isCurrent && (
                  <motion.span
                    layoutId="current-nav-bg"
                    className={`absolute inset-0 bg-white/5 border border-white/10 rounded-full shadow-inner`}
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                {/* Micro green glowing dot indicator */}
                {isCurrent && (
                  <span className="relative flex h-1.5 w-1.5">
                    <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${themePreset.text === 'text-cyan-400' ? 'bg-cyan-400' : themePreset.text === 'text-violet-400' ? 'bg-violet-400' : themePreset.text === 'text-amber-400' ? 'bg-amber-400' : 'bg-emerald-400'}`}></span>
                    <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${themePreset.text === 'text-cyan-400' ? 'bg-cyan-400' : themePreset.text === 'text-violet-400' ? 'bg-violet-400' : themePreset.text === 'text-amber-400' ? 'bg-amber-400' : 'bg-emerald-400'}`}></span>
                  </span>
                )}
                <Icon className={`w-3.5 h-3.5 ${isCurrent ? themePreset.text : 'text-slate-400'} transition-colors`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Core Frequency Regulators + AI Terminal Toggle Button */}
        <div className="flex items-center gap-4">
          {/* Frequency Presets (Theme Switcher) */}
          <div className="flex items-center gap-2 bg-slate-950/75 px-3 py-1.5 rounded-md border border-white/5">
            <span className="font-mono text-[9px] text-slate-500 uppercase tracking-widest hidden xl:inline">FREQUENCIES</span>
            <div className="flex gap-1.5">
              {Object.keys(THEME_PRESETS).map((key) => {
                const preset = THEME_PRESETS[key];
                const active = themePresetKey === key;
                return (
                  <button
                    key={key}
                    onClick={() => setThemePresetKey(key)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 relative ${
                      key === 'cyan' ? 'bg-cyan-500' : key === 'violet' ? 'bg-violet-500' : key === 'amber' ? 'bg-amber-500' : 'bg-emerald-500'
                    } ${active ? 'ring-2 ring-offset-2 ring-offset-black ring-slate-200 scale-125' : 'opacity-40 hover:opacity-100 scale-90'}`}
                    title={preset.name}
                    id={`theme-btn-${key}`}
                  />
                );
              })}
            </div>
          </div>

          {/* Persistent AI Toggle Trigger */}
          <button
            onClick={() => setTerminalOpen(!terminalOpen)}
            className={`font-mono text-xs px-3.5 py-1.5 rounded border flex items-center gap-1.5 transition-all duration-300 bg-slate-950/90 text-white ${
              terminalOpen ? `${themePreset.border} ${themePreset.text} shadow-[0_0_10px_rgba(6,182,212,0.15)]` : 'border-slate-800 hover:border-slate-700 hover:text-slate-100'
            }`}
            id="navbar-terminal-toggle"
          >
            <Terminal className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">TERMINAL</span>
            <span className={`w-1.5 h-1.5 rounded-full ${terminalOpen ? 'bg-emerald-400 animate-pulse' : 'bg-slate-600'}`} />
          </button>
        </div>
      </div>
    </header>
  );
}
