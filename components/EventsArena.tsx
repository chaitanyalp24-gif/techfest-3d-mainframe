'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { motion } from 'motion/react';
import { MessageSquareCode, Shield, Flame, Swords, Binary, Cpu, Database, Link as LinkIcon } from 'lucide-react';

interface EventCompet {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  desc: string;
  difficulty: "Tier Alpha" | "Tier Omega" | "Tier Beta";
  prize: string;
  icon: React.ComponentType<any>;
  prompt: string;
}

export default function EventsArena() {
  const { themePreset, setTerminalOpen, setActiveSection } = useApp();

  const competitions: EventCompet[] = [
    {
      id: "dev_wars",
      name: "DEV-WARS: THE CODE BATTLEFIELD",
      slug: "dev-wars",
      tagline: "Speed, optimized algorithms, and real-time zero-day compiler combats.",
      desc: "Prepare your terminal. Competitors engage in head-to-head algorithm racing, dynamic system hacking, and reverse-engineering, compiled against automated quantum grading testbenches.",
      difficulty: "Tier Omega",
      prize: "$10,000 Mainframe Node",
      icon: Binary,
      prompt: "Tell me how to prepare, register, and win the Dev-Wars: The Code Battlefield tournament."
    },
    {
      id: "robo_rumble",
      name: "ROBO-RUMBLE: MECHATRONIC CLASH",
      slug: "robo-rumble",
      tagline: "High-torque autonomous robotics, search-and-destroy arenas.",
      desc: "Assemble custom autonomous rovers and battle-bots. Combatants face off in heavy hazards-filled custom arenas demanding flawless mechanical torque, lidar mapping, and reactive computer vision navigation.",
      difficulty: "Tier Alpha",
      prize: "$15,000 Mechatronics Node",
      icon: Swords,
      prompt: "Describe the robot requirements, weight limits, and combat safety guidelines of the Robo-Rumble tournament."
    },
    {
      id: "web3_mining",
      name: "WEB3 CYBER-MINING ARENA",
      slug: "web3-mining",
      tagline: "Zero-knowledge encryption, contract infiltration, and node routing.",
      desc: "Deconstruct compromised smart-contracts, hunt critical re-entrancy bugs, audit gas optimize levels, and engineer secure distributed oracle services under active cybernetic opposition.",
      difficulty: "Tier Beta",
      prize: "$8,000 Ledger Node",
      icon: Database,
      prompt: "What skills are needed for Web3 Cyber-Mining, and what blockchain is this audit battle based on?"
    },
    {
      id: "ai_neural_hack",
      name: "AI NEURAL HACK CHALLENGE",
      slug: "ai-neural-hack",
      tagline: "Fine-tuning weights, hacking embedding nets, and training models on-the-spot.",
      desc: "Harness localized GPU servers to train real-time regression neural nets, reverse prompt-injection sequences, and craft generative multimodal architectures optimizing precision and minimizing latency.",
      difficulty: "Tier Omega",
      prize: "$12,000 Core AI Node",
      icon: Cpu,
      prompt: "Detail the system models we fine-tune and the exact evaluation metrics in the AI Neural Hack challenge."
    }
  ];

  const handleQueryAether = (promptText: string) => {
    setTerminalOpen(true);
    // Find the terminal scrollable area and append the message by calling an interactive click or just setting window command.
    // To trigger the search inside AITerminal component, we can use simple custom event emitters or dispatch standard window event.
    const customEvent = new CustomEvent('aether-feed-input', { detail: { text: promptText } });
    window.dispatchEvent(customEvent);

    // Also look for terminal element or page mainframe
    const mainframeSection = document.getElementById('mainframe');
    if (mainframeSection) {
      mainframeSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Listen to the custom event inside the script to automatically trigger chat.
  // We'll write this listener integration in the final page or inside AITerminal itself for maximum robust execution.

  return (
    <section 
      id="events" 
      className="min-h-screen py-24 px-6 relative border-t border-white/5 bg-[#010103]/40"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className={`w-1.5 h-1.5 rounded-full ${themePreset.text === 'text-cyan-400' ? 'bg-cyan-400' : themePreset.text === 'text-violet-400' ? 'bg-violet-400' : themePreset.text === 'text-amber-400' ? 'bg-amber-400' : 'bg-emerald-400'}`} />
              <span className="font-mono text-xs text-slate-500 uppercase tracking-widest">SEGMENT_01 // COMPETITIVE</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-none uppercase">
              EVENTS ARENA
            </h2>
          </div>
          <p className="font-mono text-xs text-slate-500 mt-4 md:mt-0 max-w-sm uppercase leading-relaxed text-left md:text-right">
            ENGAGE THE MAXIMUM KINETIC AND THEORETICAL CHANNELS OF OUR DIGITAL CORE CONTESTS.
          </p>
        </div>

        {/* Dynamic Competitive Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="events-grid">
          {competitions.map((arena) => {
            const Icon = arena.icon;
            return (
              <div
                key={arena.id}
                className={`bg-slate-950/80 border rounded-lg p-6 flex flex-col justify-between transition-all duration-300 relative group overflow-hidden ${themePreset.glow}`}
                id={`event-card-${arena.id}`}
              >
                {/* Visual decoration matrix node */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-white/5 to-transparent rounded-bl-full pointer-events-none" />

                <div>
                  {/* Category Pill and difficulty rating */}
                  <div className="flex items-center justify-between gap-4 mb-4 select-none">
                    <div className="p-2.5 rounded-md bg-slate-900/60 border border-white/5 text-slate-300">
                      <Icon className={`w-5 h-5 ${themePreset.text}`} />
                    </div>
                    <div className="flex gap-2">
                      <span className={`text-[9px] font-mono border px-2 py-0.5 rounded uppercase font-semibold ${themePreset.badge}`}>
                        {arena.difficulty}
                      </span>
                      <span className="text-[9px] font-mono border border-slate-800 bg-slate-900/80 px-2 py-0.5 rounded text-slate-400 uppercase font-semibold">
                        {arena.prize}
                      </span>
                    </div>
                  </div>

                  {/* Title and tagline text content */}
                  <h3 className="font-sans text-lg font-bold text-white tracking-tight uppercase group-hover:text-cyan-300 transition-colors">
                    {arena.name}
                  </h3>
                  <p className="font-mono text-xs text-slate-400 mt-2 font-medium tracking-tight h-10 overflow-hidden line-clamp-2">
                    {arena.tagline}
                  </p>
                  <p className="text-xs text-slate-500 line-clamp-3 mt-3 leading-relaxed">
                    {arena.desc}
                  </p>
                </div>

                {/* Cyber Action Bar for immediate query synchronization */}
                <div className="border-t border-white/5 mt-6 pt-4 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-1">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">SYNC NODE ACTIVE</span>
                  </div>
                  
                  <button
                    onClick={() => handleQueryAether(arena.prompt)}
                    className="font-mono text-[10px] uppercase font-bold py-2 px-4 rounded border border-slate-800 hover:border-slate-700 bg-slate-900 text-slate-300 hover:text-white transition-all flex items-center justify-center gap-2"
                    id={`query-event-${arena.id}`}
                  >
                    <MessageSquareCode className="w-3.5 h-3.5" />
                    <span>QUERY MAIN_CORE LOGS</span>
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
