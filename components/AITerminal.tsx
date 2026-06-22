'use client';

import React, { useState, useRef, useEffect } from 'react';
import { useApp } from '@/context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal, Send, X, AlertTriangle, MessageSquareCode, Minimize2, Maximize2, Shield, Calendar, Sparkles } from 'lucide-react';

interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export default function AITerminal() {
  const { themePreset, terminalOpen, setTerminalOpen } = useApp();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'model',
      text: "System sync verified. Aether Core Mainframe Core online.\nWelcome, Operator. I am Aether, the quantum neural unit. Ready to assist with events, workshops, scheduling matrices, or technical diagnostics.",
      timestamp: new Date()
    }
  ]);
  const [inputVal, setInputVal] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorText, setErrorText] = useState<string | null>(null);
  const [isMinimized, setIsMinimized] = useState(false);

  const consoleEndRef = useRef<HTMLDivElement>(null);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    setErrorText(null);
    const userMsg: ChatMessage = {
      role: 'user',
      text: textToSend,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal('');
    setLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: textToSend,
          history: messages.slice(-10) // Send past 10 messages to preserve context
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Mainframe synchronization interrupted.");
      }

      setMessages((prev) => [
        ...prev,
        {
          role: 'model',
          text: data.text,
          timestamp: new Date()
        }
      ]);
    } catch (err: any) {
      console.error(err);
      setErrorText(err.message || "Unable to route message through quantum transceivers.");
    } finally {
      setLoading(false);
    }
  };

  // Auto-scroll to terminal bottom on message change
  const scrollToBottom = () => {
    consoleEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (terminalOpen) {
      scrollToBottom();
    }
  }, [messages, terminalOpen, loading]);

  // Sync prompts originating from card triggers
  useEffect(() => {
    const handleFeedInput = (e: Event) => {
      const customEvent = e as CustomEvent<{ text: string }>;
      if (customEvent.detail && customEvent.detail.text) {
        setIsMinimized(false);
        handleSendMessage(customEvent.detail.text);
      }
    };

    window.addEventListener('aether-feed-input', handleFeedInput);
    return () => window.removeEventListener('aether-feed-input', handleFeedInput);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [messages, loading]); // dynamic listener setup

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(inputVal);
  };

  // Pre-compiled query acceleratorchips (click-to-question macros)
  const queryAccelerators = [
    { label: "Day 2 Schedule", text: "What is happening on techfest day 2?", icon: Calendar },
    { label: "Coding Arena", text: "Tell me about the Dev-Wars competition events", icon: MessageSquareCode },
    { label: "Who is Aether?", text: "What is your core intelligence purpose?", icon: Shield },
  ];

  if (!terminalOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed bottom-6 right-6 z-50 w-full max-w-lg px-4 sm:px-0">
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.97 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className={`flex flex-col rounded-lg bg-slate-950/95 border border-slate-800 backdrop-blur-xl overflow-hidden hover:border-slate-700 transition-colors shadow-2xl ${
            isMinimized ? 'h-14' : 'h-[500px]'
          }`}
          id="ai-terminal-container"
        >
          {/* CRT cathode tube gloss layer */}
          <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.02)_0%,rgba(0,0,0,0)_80%)] mix-blend-overlay" />
          
          {/* Terminal Title Bar Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-slate-900/60 font-mono text-xs select-none">
            <div className="flex items-center gap-2">
              <Terminal className={`w-4 h-4 ${themePreset.text} animate-pulse`} />
              <span className="font-bold tracking-wider text-slate-200">AETHER_CORE_SHELL</span>
              <span className="px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-500/80 border border-amber-500/20 text-[9px] font-semibold tracking-wide">SECURE_LINK</span>
            </div>

            <div className="flex items-center gap-1.5">
              {/* Minimize action button */}
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="p-1 rounded text-slate-400 hover:text-slate-100 hover:bg-white/5 transition-colors"
                title={isMinimized ? "Expand Mainframe Command Monitor" : "Collapse"}
                id="terminal-minimize"
              >
                {isMinimized ? <Maximize2 className="w-3.5 h-3.5" /> : <Minimize2 className="w-3.5 h-3.5" />}
              </button>

              {/* Close Terminal entirely */}
              <button
                onClick={() => setTerminalOpen(false)}
                className="p-1 rounded text-slate-400 hover:text-red-400 hover:bg-white/5 transition-colors"
                id="terminal-close"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <AnimatePresence>
            {!isMinimized && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col flex-1 overflow-hidden"
              >
                {/* Scrollable Command message log */}
                <div 
                  className="flex-1 overflow-y-auto p-4 space-y-4 font-mono text-xs leading-relaxed text-slate-300 custom-scrollbar relative"
                  id="terminal-msg-log"
                >
                  <div className="border border-slate-900 bg-slate-950 p-3 rounded-md text-[11px] text-slate-400 space-y-1 select-none">
                    <p className={`font-bold uppercase tracking-widest ${themePreset.text}`}>SYSTEM NODE ID: L-CORE-AI</p>
                    <p>QUANTUM MODEL: GEMINI-3.5-FLASH // FREQUENCY LOCK ACTIVE</p>
                    <p>STATUS: OPERATIONAL // SYSTEM COMPATIBILITY 100%</p>
                    <div className="border-t border-slate-900/80 my-1 pt-1 flex gap-2">
                      <span className="text-emerald-500">● SECURE CHATTER ACTIVE</span>
                      <span className="text-slate-600">|</span>
                      <span>LATENCY: ZERO_VECTOR</span>
                    </div>
                  </div>

                  {messages.map((msg, idx) => (
                    <div 
                      key={idx} 
                      className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                    >
                      <div className={`text-[10px] text-slate-500 mb-1 flex items-center gap-1.5`}>
                        <span>{msg.role === 'user' ? 'OPERATOR' : 'AETHER'}</span>
                        <span>•</span>
                        <span>{msg.timestamp.toLocaleTimeString()}</span>
                      </div>
                      <div 
                        className={`rounded-md p-3 whitespace-pre-wrap max-w-[85%] border leading-relaxed ${
                          msg.role === 'user' 
                          ? 'bg-slate-950 text-white border-slate-800' 
                          : `bg-[#0a0f1d]/40 text-slate-200 border-indigo-950/50 ${themePreset.glow}`
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  ))}

                  {/* Typing Decryption Loader */}
                  {loading && (
                    <div className="flex flex-col items-start">
                      <span className="text-[10px] text-slate-500 mb-1">AETHER</span>
                      <div className="bg-[#050b14]/50 border border-cyan-950 p-3 rounded-md flex items-center gap-2 text-slate-400">
                        <div className="flex items-center space-x-1">
                          <span className={`w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce`} style={{ animationDelay: '0ms' }} />
                          <span className={`w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce`} style={{ animationDelay: '150ms' }} />
                          <span className={`w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce`} style={{ animationDelay: '300ms' }} />
                        </div>
                        <span className="text-[10px] tracking-wide uppercase animate-pulse">Deciphering mainframe response...</span>
                      </div>
                    </div>
                  )}

                  {/* Synchronizer Error banner */}
                  {errorText && (
                    <div className="bg-red-950/20 border border-red-900/50 p-3 rounded-md text-red-400 flex flex-col gap-1">
                      <div className="flex items-center gap-1.5 font-bold">
                        <AlertTriangle className="w-4 h-4 text-red-500" />
                        <span>TRANSCEIVER ERR: MAIN_SYNC_TIMED_OUT</span>
                      </div>
                      <p className="text-[10px]">{errorText}</p>
                      <button 
                        onClick={() => handleSendMessage(messages[messages.length - 1]?.text || "hello")}
                        className="text-left underline text-red-300 font-bold mt-1 text-[10px]"
                        id="terminal-retry-sync"
                      >
                        RETRY SYNCHRONIZATION
                      </button>
                    </div>
                  )}

                  <div ref={consoleEndRef} />
                </div>

                {/* Precompiled Prompt Chips accelerators */}
                <div className="px-4 py-2 bg-slate-950/60 border-t border-white/5 flex gap-1.5 overflow-x-auto select-none no-scrollbar">
                  {queryAccelerators.map((chip, idx) => {
                    const ChipIcon = chip.icon;
                    return (
                      <button
                        key={idx}
                        onClick={() => handleSendMessage(chip.text)}
                        className="px-2.5 py-1 rounded bg-slate-900 border border-slate-800 text-[10px] font-mono text-slate-400 hover:text-white hover:border-slate-700 whitespace-nowrap transition-colors flex items-center gap-1.5"
                        id={`accelerator-${idx}`}
                      >
                        <ChipIcon className={`w-3 h-3 ${themePreset.text}`} />
                        <span>{chip.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Inputs Submission Console bar */}
                <form 
                  onSubmit={handleFormSubmit}
                  className="p-3 border-t border-white/5 bg-slate-950/95 flex items-center gap-2"
                >
                  <div className="flex-1 relative flex items-center">
                    <span className={`absolute left-3 font-mono text-xs font-bold leading-none ${themePreset.text}`}>&gt;</span>
                    <input
                      type="text"
                      className="w-full bg-slate-900 border border-slate-800 rounded px-3 py-2 pl-7 font-mono text-xs text-white placeholder-slate-600 focus:outline-none focus:border-slate-600 focus:ring-1 focus:ring-slate-700"
                      placeholder="ENTER DIRECT MEMORY QUERY COMMAND..."
                      value={inputVal}
                      onChange={(e) => setInputVal(e.target.value)}
                      disabled={loading}
                      id="terminal-message-input"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={loading || !inputVal.trim()}
                    className={`p-2 rounded bg-slate-900 border border-slate-800 text-slate-400 hover:text-white hover:border-slate-700 disabled:opacity-30 disabled:hover:text-slate-400 disabled:hover:border-slate-800 transition-colors cursor-pointer`}
                    id="terminal-submit-btn"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
