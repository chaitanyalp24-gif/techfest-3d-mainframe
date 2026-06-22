'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { motion } from 'motion/react';
import { Sparkles, Calendar, Clock, MapPin, User, ArrowRight, Lightbulb } from 'lucide-react';

interface WorkshopItem {
  id: string;
  title: string;
  speaker: string;
  role: string;
  track: string;
  time: string;
  venue: string;
  desc: string;
  prompt: string;
}

export default function Workshops() {
  const { themePreset, setTerminalOpen } = useApp();

  const workshops: WorkshopItem[] = [
    {
      id: "quantum_node",
      title: "SUPERPOSED PROGRAMMING & QUBIT COMPILING",
      speaker: "Dr. Linus Vance",
      role: "Director of Quantum Logic, Qubits Systems",
      track: "Quantum Systems Core-01",
      time: "Day 1 / 10:00 - 12:00",
      venue: "Mainframe Hall alpha",
      desc: "An immersive deep dive into quantum compiler toolchains, state tomographies, and practical Qiskit circuit optimization. Learn to debug decoherence algorithms.",
      prompt: "I want to attend Dr. Linus Vance's Qubit Compiling workshop. Can you tell me what prerequisites or mathematical basics are expected before entering?"
    },
    {
      id: "neo_crypt",
      title: "HOMOMORPHIC SHARDS & ZERO-KNOWLEDGE NETWORKS",
      speaker: "Sophia Thorne",
      role: "Lead Cryptographer, ShieldLabs SEC",
      track: "Quantum Cyber Security",
      time: "Day 1 / 14:00 - 16:30",
      venue: "Sector 4 Cyber-Deck",
      desc: "Exploring modern zero-knowledge groth16 circuits, decentralized identity networks, and end-to-end homomorphic database engines under post-quantum cryptography frameworks.",
      prompt: "What is homomorphic encryption, and how is Sophia Thorne structured to present it in the Zero-Knowledge Networks workshop?"
    },
    {
      id: "bio_node",
      title: "BCI TELEMETRY & MULTI-CHANNEL DATA FILTERING",
      speaker: "Dr. Sarah Chen",
      role: "Founder, NeuralNet Medical Interfaces",
      track: "Bio-Interface Engineering",
      time: "Day 2 / 11:00 - 13:00",
      venue: "Holograph Stage beta",
      desc: "Deconstruct brain-computer interface (BCI) telemetry pipelines. Practice real-time digital filtering, electroencephalography wave parsing, and motor-imagery training nets.",
      prompt: "Could you tell me what hardware sensors Dr. Sarah Chen's Bio-Interface workshop uses, and if there is a real-time brainwave test track?"
    },
    {
      id: "fusion_control",
      title: "FUSION CONTROL LOOPS & NANOSECOND POWER RAIL SYSTEMS",
      speaker: "Prof. Marc Sterling",
      role: "Nuclear Ignition controls, Apex Fusion Core",
      track: "Advanced Propulsion & Energy",
      time: "Day 2 / 16:00 - 18:30",
      venue: "Quantum Reactor Deck",
      desc: "Deconstruct feed-forward sensor fusion loops managed with sub-nanosecond PLC systems. Study extreme temperature telemetry grids and containment field optimization matrices.",
      prompt: "What is the laser pulse technology or feedback telemetry explained under Prof. Marc Sterling's Fusion Control Loops workshop?"
    }
  ];

  const handleQueryWorkshop = (promptText: string) => {
    setTerminalOpen(true);
    const customEvent = new CustomEvent('aether-feed-input', { detail: { text: promptText } });
    window.dispatchEvent(customEvent);

    const mainframeSection = document.getElementById('mainframe');
    if (mainframeSection) {
      mainframeSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="workshops" 
      className="min-h-screen py-24 px-6 relative border-t border-white/5 bg-[#010103]/60"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className={`w-1.5 h-1.5 rounded-full ${themePreset.text === 'text-cyan-400' ? 'bg-cyan-400' : themePreset.text === 'text-violet-400' ? 'bg-violet-400' : themePreset.text === 'text-amber-400' ? 'bg-amber-400' : 'bg-emerald-400'}`} />
              <span className="font-mono text-xs text-slate-500 uppercase tracking-widest">SEGMENT_02 // SYLLABI</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-none uppercase">
              WORKSHOPS & KEYNOTES
            </h2>
          </div>
          <p className="font-mono text-xs text-slate-500 mt-4 md:mt-0 max-w-sm uppercase leading-relaxed text-left md:text-right">
            EXPAND YOUR THEORETICAL SPECTRUM GUIDED BY GLOBALLY RENOWNED SYSTEM DIRECTORS.
          </p>
        </div>

        {/* Timeline Timeline Segment list */}
        <div className="space-y-8" id="workshops-list">
          {workshops.map((wk, idx) => {
            return (
              <div 
                key={wk.id} 
                className="bg-slate-950/45 hover:bg-slate-950/80 border border-slate-900/60 hover:border-slate-800 rounded-lg p-6 lg:p-8 transition-all duration-300 flex flex-col lg:flex-row gap-6 items-stretch justify-between relative group"
                id={`workshop-item-${wk.id}`}
              >
                {/* Embedded decorative index counter */}
                <span className="absolute bottom-4 right-6 font-mono text-[45px] font-bold text-white/5 leading-none select-none tracking-tighter">
                  WK_0{idx + 1}
                </span>

                {/* Left Side: Schedule and Speaker Node specifications */}
                <div className="flex-1 space-y-4">
                  <div className="flex flex-wrap items-center gap-3 select-none">
                    <span className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 font-mono text-[10px] text-slate-400 uppercase">
                      {wk.track}
                    </span>
                    <span className={`text-[10px] font-mono font-medium flex items-center gap-1 ${themePreset.text}`}>
                      <Calendar className="w-3 h-3" />
                      <span>{wk.time}</span>
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold font-sans tracking-tight text-white uppercase group-hover:text-cyan-300 transition-colors">
                      {wk.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-2 max-w-3xl leading-relaxed">
                      {wk.desc}
                    </p>
                  </div>

                  {/* Speaker Details Row */}
                  <div className="flex items-center gap-3 bg-slate-900/40 border border-white/5 p-3 rounded-md max-w-lg select-text">
                    <div className="w-10 h-10 rounded bg-slate-950 border border-slate-800 flex items-center justify-center text-slate-400">
                      <User className="w-5 h-5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-mono text-xs font-bold text-white">{wk.speaker}</span>
                      <span className="font-mono text-[10px] text-slate-500">{wk.role}</span>
                    </div>
                  </div>
                </div>

                {/* Right Side: Venue & Action Trigger node */}
                <div className="border-t lg:border-t-0 lg:border-l border-white/5 pt-6 lg:pt-0 lg:pl-8 flex flex-row lg:flex-col justify-between items-start lg:items-end lg:justify-center w-full lg:w-48 gap-4 select-none">
                  <div className="text-left lg:text-right">
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">VENUE COORDINATES</span>
                    <div className="flex items-center gap-1 text-slate-300 font-mono text-xs mt-1 font-semibold">
                      <MapPin className="w-3.5 h-3.5 text-rose-500" />
                      <span>{wk.venue}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleQueryWorkshop(wk.prompt)}
                    className={`font-mono text-[10px] font-bold py-2.5 px-4 rounded border text-slate-300 hover:text-white bg-slate-950 border-slate-800 hover:border-slate-600 transition-all cursor-pointer flex items-center gap-1.5 w-full lg:w-auto text-center justify-center`}
                    id={`query-workshop-${wk.id}`}
                  >
                    <span>CONNECT RESEARCH</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
