'use client';

import React, { useState } from 'react';
import { useApp } from '@/context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, ChevronUp, Star, PhoneCall, Terminal, MessageSquareCode } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
  category: "General Register" | "Platform Debug" | "Arena Specs";
}

export default function HelpSection() {
  const { themePreset, setTerminalOpen } = useApp();
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  const faqs: FaqItem[] = [
    {
      question: "How do I register for Techfest competative arenas?",
      answer: "Establish your connection via our dashboard terminal by providing your Node identifier (User Email) and targeting your preferred Arena (e.g. Dev-Wars, Robo-Rumble). Registration codes will be synchronized directly to your node.",
      category: "General Register"
    },
    {
      question: "Are there any physical hardware requirements for workshops?",
      answer: "We supply all computing cores, neural sensors, and quantum compilation licenses on-site. Participants in BCI Bio-Telemetry are recommended to bring portable development laptops supporting python / C++ compilers.",
      category: "Arena Specs"
    },
    {
      question: "What should I do if my Aether AI Terminal drops connection?",
      answer: "Verify your API Key configurations within the secure settings pane. In case of localized mainframe overload, you can click the 'Retry Synchronization' indicator shown in the terminal console to re-route your signal packets.",
      category: "Platform Debug"
    },
    {
      question: "Under what model is Aether Core AI running?",
      answer: "Our artificial intelligence guide operates via Google's gemini-3.5-flash framework model. All system directives are executed with end-to-end, server-side payload delivery, keeping critical keys private.",
      category: "Platform Debug"
    }
  ];

  const handleToggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  const handleQueryFaq = (promptText: string) => {
    setTerminalOpen(true);
    const customEvent = new CustomEvent('aether-feed-input', { detail: { text: promptText } });
    window.dispatchEvent(customEvent);

    const mainframeSection = document.getElementById('mainframe');
    if (mainframeSection) {
      mainframeSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenInteractiveSupport = () => {
    setTerminalOpen(true);
    const customEvent = new CustomEvent('aether-feed-input', { 
      detail: { text: "Request Human Support Node: Sync mainframe coordinates and connect support specialist operator." } 
    });
    window.dispatchEvent(customEvent);

    const mainframeSection = document.getElementById('mainframe');
    if (mainframeSection) {
      mainframeSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
      id="faq" 
      className="min-h-screen py-24 px-6 relative border-t border-white/5 bg-[#010103]/60 flex flex-col justify-center"
    >
      <div className="max-w-4xl mx-auto w-full">
        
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
              <span className="font-mono text-xs text-slate-500 uppercase tracking-widest">SEGMENT_04 // RESOLUTIONS</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-none uppercase">
              HELP & FAQ SHELL
            </h2>
          </div>
          <p className="font-mono text-xs text-slate-500 mt-4 md:mt-0 max-w-sm uppercase leading-relaxed text-left md:text-right">
            RESOLVING HARDWARE CALIBRATION ISSUES, REGISTRATION DISCREPANCIES AND CONSOLE COMPILER QUERIES.
          </p>
        </div>

        {/* Dynamic Interactive Accordions */}
        <div className="space-y-4 mb-16" id="faq-accordions">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div 
                key={idx}
                className="bg-slate-950/40 border border-slate-900 rounded-lg overflow-hidden transition-all duration-300"
                id={`faq-item-${idx}`}
              >
                {/* Trigger bar */}
                <button
                  onClick={() => handleToggle(idx)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left font-sans text-sm font-semibold text-white uppercase tracking-tight focus:outline-none focus:bg-slate-950/80"
                >
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs text-slate-500">[{faq.category}]</span>
                    <span>{faq.question}</span>
                  </div>
                  {isOpen ? (
                    <ChevronUp className={`w-4 h-4 ${themePreset.text}`} />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-slate-500" />
                  )}
                </button>

                {/* Animated content expansion */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="border-t border-white/5 bg-slate-950/80"
                    >
                      <div className="px-6 py-4 flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <p className="text-xs text-slate-400 leading-relaxed max-w-2xl">
                          {faq.answer}
                        </p>
                        
                        <button
                          onClick={() => handleQueryFaq(`Regarding: "${faq.question}". Can you provide more details?`)}
                          className="font-mono text-[9px] uppercase font-bold py-1.5 px-3 rounded border border-slate-800 bg-slate-900 text-slate-400 hover:text-white transition-all flex items-center gap-1 w-full sm:w-auto text-center justify-center whitespace-nowrap self-start"
                        >
                          <MessageSquareCode className="w-3.5 h-3.5" />
                          <span>SYNAPSE DISCOVERY</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Floating Call To Support Section */}
        <div className="bg-[#050609]/80 border border-slate-900 rounded-lg p-8 text-center flex flex-col items-center justify-center relative overflow-hidden select-none">
          <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-[#ffffff02] to-transparent rounded-bl-full" />
          
          <div className="max-w-md">
            <h3 className="font-sans text-lg font-bold text-white uppercase mb-2">
              NEED MANUAL SYSTEM INTERVENTION?
            </h3>
            <p className="text-[11px] text-slate-500 leading-relaxed mb-6">
              If your database queries require a dedicated human support specialist node, establish an auxiliary terminal link directly to our administrative supervisors.
            </p>

            <button
              onClick={handleOpenInteractiveSupport}
              className={`font-mono text-xs px-6 py-2.5 rounded border font-semibold flex items-center justify-center gap-2 transition-all duration-350 bg-slate-950 text-[#ffffff] border-slate-800 hover:border-slate-700 mx-auto cursor-pointer`}
              id="request-human-support-btn"
            >
              <Terminal className={`w-3.5 h-3.5 ${themePreset.text}`} />
              <span>REQUEST HUMAN SUPPORT NODE</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
