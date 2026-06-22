'use client';

import React from 'react';
import { useApp } from '@/context/AppContext';
import { motion } from 'motion/react';
import { Target, Users, Landmark, Award, ShieldCheck, Microscope, Database, Sparkles, MessageSquareCode } from 'lucide-react';

interface StatItem {
  value: string;
  label: string;
  meta: string;
}

interface CommitteeItem {
  name: string;
  codeName: string;
  focus: string;
  leader: string;
  icon: React.ComponentType<any>;
}

export default function AboutUs() {
  const { themePreset, setTerminalOpen } = useApp();

  const stats: StatItem[] = [
    { value: "50,000+", label: "ACTIVE NODES", meta: "Global Participants" },
    { value: "180+", label: "GRID SECTORS", meta: "Competitors & Institutes" },
    { value: "$75K+", label: "FUSION INCENTIVE", meta: "Cumulative Prize Matrix" },
    { value: "0.2ms", label: "AIT_COR_LATENCY", meta: "Sub-Nanosecond Synapse" }
  ];

  const committees: CommitteeItem[] = [
    {
      name: "Quantum Logic Division",
      codeName: "SEC_QLD_01",
      focus: "Superposed compiling, state debugger setups, and high-performance server grids.",
      leader: "Dr. Linus Vance",
      icon: Database
    },
    {
      name: "Automated Mech & Dynamics",
      codeName: "SEC_AMD_02",
      focus: "Lidar sensors, microcontrollers calibration, active combat mechanics, and high-torque drives.",
      leader: "Prof. Clara Bell",
      icon: Microscope
    },
    {
      name: "Security Protocols & Encryption",
      codeName: "SEC_SPE_03",
      focus: "Post-quantum cryptographies, zk-SNARK compiler designs, and distributed routing safety.",
      leader: "Sophia Thorne",
      icon: ShieldCheck
    }
  ];

  const handleQueryMission = (topic: string) => {
    setTerminalOpen(true);
    const textPrompt = `Explain the vision, history, and operation codes behind the ${topic} of Techfest.`;
    const customEvent = new CustomEvent('aether-feed-input', { detail: { text: textPrompt } });
    window.dispatchEvent(customEvent);

    const mainframeSection = document.getElementById('mainframe');
    if (mainframeSection) {
      mainframeSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="about" 
      className="min-h-screen py-24 px-6 relative border-t border-white/5 bg-[#010103]/45"
    >
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className={`w-1.5 h-1.5 rounded-full ${
                themePreset.text === 'text-cyan-400' ? 'bg-cyan-400' 
                : themePreset.text === 'text-violet-400' ? 'bg-violet-400' 
                : themePreset.text === 'text-amber-400' ? 'bg-amber-400' 
                : 'bg-emerald-400'
              }`} />
              <span className="font-mono text-xs text-slate-500 uppercase tracking-widest">SEGMENT_03 // CORE VISION</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-none uppercase">
              ABOUT THE MAINFRAME
            </h2>
          </div>
          <p className="font-mono text-xs text-slate-500 mt-4 md:mt-0 max-w-sm uppercase leading-relaxed text-left md:text-right">
            UNDERSTANDING THE QUANTUM FOUNDATIONS AND HIGH-FIDELITY LABORATORY COMMITTEES BEHIND TECHFEST.
          </p>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-12">
          
          {/* Main Vision card - double column */}
          <div className="lg:col-span-2 bg-[#020205]/80 border border-slate-900 rounded-lg p-8 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-white/5 to-transparent rounded-bl-full pointer-events-none" />
            
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-slate-400 font-mono text-xs uppercase tracking-wider">
                <Target className={`w-4 h-4 ${themePreset.text}`} />
                <span>Operational Core objective</span>
              </div>
              <h3 className="text-2xl font-bold font-sans tracking-tight text-white uppercase">
                ENGINEERING THE NEXT DIMENSION OF COGNITIVE TECHNOLOGIES
              </h3>
              <p className="text-xs text-slate-400 leading-relaxed max-w-2xl">
                Techfest serves as a globally-scaled testbed for elite developers, robot designers, and cryptographic researchers. Our mainframe is architected to test physical limits, re-evaluate secure state machines, and forge synergistic alliances across decentralized computing nodes.
              </p>
              <p className="text-xs text-slate-500 leading-relaxed max-w-2xl">
                Established as a localized laboratory assembly, Techfest has grown into a multi-sector quantum network encompassing computational forums, interactive mechatronics warfare, and neural fine-tuning initiatives.
              </p>
            </div>

            <div className="border-t border-white/5 pt-6 mt-8 flex flex-wrap gap-4 items-center justify-between select-none">
              <span className="font-mono text-[9px] text-slate-500">SYSTEM CODES: EN_SYS // COMP_01</span>
              <button 
                onClick={() => handleQueryMission("Grand Core Vision")}
                className="font-mono text-[10px] text-white underline hover:text-cyan-300 transition-colors uppercase flex items-center gap-1"
                id="query-vision-btn"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>DECRYPT ALLIANCE INTEL</span>
              </button>
            </div>
          </div>

          {/* Interactive Core Values / Stats overview */}
          <div className="bg-slate-950/70 border border-slate-900 rounded-lg p-8 flex flex-col justify-between relative overflow-hidden">
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-slate-400 font-mono text-xs uppercase tracking-wider">
                <Users className={`w-4 h-4 ${themePreset.text}`} />
                <span>QUANTUM FOOTPRINT</span>
              </div>
              
              {/* Dynamic stats list */}
              <div className="grid grid-cols-2 gap-4">
                {stats.map((st, idx) => (
                  <div key={idx} className="border-l border-slate-800 pl-3">
                    <div className="font-mono text-xl sm:text-2xl font-bold text-white tracking-tight">{st.value}</div>
                    <div className="font-mono text-[9px] text-slate-400 font-semibold tracking-wide mt-1">{st.label}</div>
                    <div className="font-mono text-[8px] text-slate-600 mt-0.5">{st.meta}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-white/5 pt-6 mt-8 select-none">
              <span className="text-[10px] font-mono text-slate-500 uppercase block">NETWORK GATE LINK: ONLINE</span>
            </div>
          </div>
        </div>

        {/* Committees grid */}
        <h3 className="font-mono text-xs text-slate-400 uppercase tracking-widest mb-6 block lg:mt-16">
          SYS_MAINFRAME // TECHNICAL DIVISIONS
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" id="committees-grid">
          {committees.map((co, idx) => {
            const CommitteeIcon = co.icon;
            return (
              <div 
                key={idx}
                className={`bg-slate-950/45 hover:bg-slate-950/80 border border-slate-900/60 hover:border-slate-800 rounded-lg p-6 transition-all duration-300 flex flex-col justify-between group relative`}
                id={`committee-item-${idx}`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between select-none">
                    <div className="p-2.5 rounded bg-slate-900 border border-white/5 text-slate-300">
                      <CommitteeIcon className={`w-5 h-5 ${themePreset.text}`} />
                    </div>
                    <span className="text-[9px] font-mono text-slate-500 tracking-wider bg-slate-900 p-1 pl-2 pr-2 border border-slate-800/65 rounded">
                      {co.codeName}
                    </span>
                  </div>

                  <div>
                    <h4 className="font-sans text-sm font-bold text-slate-200 tracking-normal uppercase transition-colors group-hover:text-cyan-400">
                      {co.name}
                    </h4>
                    <p className="text-[11px] text-slate-400 mt-1">
                      Leader: {co.leader}
                    </p>
                    <p className="text-xs text-slate-500 mt-2.5 leading-relaxed">
                      {co.focus}
                    </p>
                  </div>
                </div>

                <div className="border-t border-white/5 mt-6 pt-4 flex items-center justify-between select-none">
                  <span className="text-[9px] font-mono text-slate-600">SYS_SEC // AUTH_KEY_0{idx + 1}</span>
                  <button 
                    onClick={() => handleQueryMission(`Committee division: ${co.name}`)}
                    className="p-1 rounded text-slate-400 hover:text-white transition-colors"
                    id={`query-committee-${idx}`}
                  >
                    <MessageSquareCode className="w-3.5 h-3.5" />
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
