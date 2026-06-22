'use client';

import React, { useState, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { motion } from 'motion/react';
import { Server, Activity, ShieldAlert, Thermometer, Cpu, RefreshCw, Radio } from 'lucide-react';

export default function QuantumMainframe() {
  const { themePreset, terminalOpen, setTerminalOpen } = useApp();
  
  // Simulated core specifications states in real-time
  const [coreTemp, setCoreTemp] = useState(38.2);
  const [coherence, setCoherence] = useState(99.98);
  const [cpuLoad, setCpuLoad] = useState(14.2);

  useEffect(() => {
    const interval = setInterval(() => {
      setCoreTemp((prev) => {
        const offset = (Math.random() - 0.5) * 0.4;
        return parseFloat(Math.max(36.1, Math.min(41.0, prev + offset)).toFixed(1));
      });
      setCoherence((prev) => {
        const offset = (Math.random() - 0.5) * 0.02;
        return parseFloat(Math.max(99.8, Math.min(100.0, prev + offset)).toFixed(2));
      });
      setCpuLoad((prev) => {
        const offset = (Math.random() - 0.5) * 2;
        return parseFloat(Math.max(8.0, Math.min(30.0, prev + offset)).toFixed(1));
      });
    }, 1200);

    return () => clearInterval(interval);
  }, []);

  return (
    <section 
      id="mainframe" 
      className="min-h-screen py-24 px-6 relative border-t border-white/5 bg-[#010103]/60 flex flex-col justify-center"
    >
      <div className="max-w-5xl mx-auto w-full">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className={`w-1.5 h-1.5 rounded-full ${themePreset.text === 'text-cyan-400' ? 'bg-cyan-400' : themePreset.text === 'text-violet-400' ? 'bg-violet-400' : themePreset.text === 'text-amber-400' ? 'bg-amber-400' : 'bg-emerald-400'}`} />
              <span className="font-mono text-xs text-slate-500 uppercase tracking-widest">SEGMENT_03 // TELEMETRY</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-none uppercase">
              MAINFRAME CORE DECK
            </h2>
          </div>
          <p className="font-mono text-xs text-slate-500 mt-4 md:mt-0 max-w-sm uppercase leading-relaxed text-left md:text-right">
            MONITOR LIVE HOST SYSTEMS AND REBALANCE SUB-SYNAPSIBLE AI QUANTUM NETWORKS.
          </p>
        </div>

        {/* Console Chassis Board */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          
          {/* Diagnostic Card 1: Core temp */}
          <div className="bg-slate-950/75 border border-slate-900 rounded-lg p-6 relative overflow-hidden flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-400 font-mono text-xs mb-6 select-none">
              <span>THERMAL VECTOR</span>
              <Thermometer className="w-4 h-4 text-rose-500" />
            </div>
            <div>
              <div className="font-mono text-4xl font-bold tracking-tight text-white mb-2">
                {coreTemp} <span className="text-xs text-slate-500">°C</span>
              </div>
              <div className="font-mono text-[10px] text-slate-500 uppercase">SYS_HEAT: REGULAR FREQ DOCK</div>
            </div>
          </div>

          {/* Diagnostic Card 2: Coherence */}
          <div className="bg-slate-950/75 border border-slate-900 rounded-lg p-6 relative overflow-hidden flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-400 font-mono text-xs mb-6 select-none">
              <span>QUANTUM COHERENCE</span>
              <Activity className={`w-4 h-4 ${themePreset.text}`} />
            </div>
            <div>
              <div className="font-mono text-4xl font-bold tracking-tight text-white mb-2">
                {coherence} <span className="text-xs text-slate-500">%</span>
              </div>
              <div className="font-mono text-[10px] text-slate-500 uppercase">SYNAPSE GRID LOCKS Stable</div>
            </div>
          </div>

          {/* Diagnostic Card 3: Load */}
          <div className="bg-slate-950/75 border border-slate-900 rounded-lg p-6 relative overflow-hidden flex flex-col justify-between">
            <div className="flex items-center justify-between text-slate-400 font-mono text-xs mb-6 select-none">
              <span>CORE LOAD CAP</span>
              <Cpu className="w-4 h-4 text-emerald-500" />
            </div>
            <div>
              <div className="font-mono text-4xl font-bold tracking-tight text-white mb-2">
                {cpuLoad} <span className="text-xs text-slate-500">%</span>
              </div>
              <div className="font-mono text-[10px] text-slate-500 uppercase">AETHER CORE ENGINE LATENCY: CLEAR</div>
            </div>
          </div>
        </div>

        {/* Central Terminal Connection HUD Launcher panel */}
        <div className={`bg-gradient-to-br from-slate-950 to-[#05060b] border rounded-xl p-8 lg:p-12 text-center relative overflow-hidden ${themePreset.glow}`}>
          
          {/* Structural background coordinate indicators */}
          <div className="absolute top-4 left-4 font-mono text-[9px] text-[#ffffff04] select-none text-left leading-relaxed">
            SYSTEM_ID: SEC-F210-AETHER<br/>
            GRID_TRANSCEIVERS: MATCHED
          </div>
          <div className="absolute top-4 right-4 font-mono text-[9px] text-[#ffffff04] select-none text-right leading-relaxed">
            HOLOGRAPHIC MODE: ACTIVE<br/>
            IP_SYNC: SHIELD_ENCRYPTED
          </div>

          <div className="max-w-xl mx-auto flex flex-col items-center">
            <div className={`w-14 h-14 rounded-full border flex items-center justify-center bg-slate-950 text-[#ffffff] mb-6 ${themePreset.border}/40 shadow-sm`}>
              <Server className={`w-6 h-6 ${themePreset.text} animate-pulse`} />
            </div>

            <h3 className="font-sans text-2xl font-bold tracking-tight text-white uppercase mb-3">
              AETHER CORE NEURAL AI DOCK
            </h3>
            
            <p className="text-xs text-slate-400 leading-relaxed mb-8">
              Aether is synced with the official Techfest schedule, coding compilers, robotics grids, and event syllabus data. Tap below to launch Aether Command Terminal shell and request instant event details.
            </p>

            <button
              onClick={() => setTerminalOpen(!terminalOpen)}
              className={`font-mono text-xs px-8 py-3.5 rounded border font-semibold flex items-center justify-center gap-2.5 transition-all duration-350 cursor-pointer ${
                terminalOpen 
                ? 'bg-transparent text-white border-slate-700 hover:border-slate-500' 
                : `${themePreset.border} ${themePreset.text} bg-[#010103]/90 hover:bg-slate-900 shadow-md`
              }`}
              id="mainframe-toggle-terminal-btn"
            >
              <Radio className={`w-4 h-4 ${terminalOpen ? 'animate-ping' : ''}`} />
              <span>{terminalOpen ? "DISCONNECT AI TERMINAL MONITOR" : "BOOT AETHER AI TERMINAL LINK"}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
