'use client';

import React, { useState } from 'react';
import { AppProvider, useApp } from '@/context/AppContext';
import QuantumCanvas from '@/components/QuantumCanvas';
import QuantumNavbar from '@/components/QuantumNavbar';
import MainframeBootScreen from '@/components/MainframeBootScreen';
import Hero from '@/components/Hero';
import EventsArena from '@/components/EventsArena';
import Workshops from '@/components/Workshops';
import AboutUs from '@/components/AboutUs';
import QuantumMainframe from '@/components/QuantumMainframe';
import HelpSection from '@/components/HelpSection';
import AITerminal from '@/components/AITerminal';
import { AnimatePresence, motion } from 'motion/react';

function MainframePortal() {
  const [booted, setBooted] = useState(false);
  const { themePreset } = useApp();

  return (
    <div className="relative text-white selection:bg-cyan-500/30 selection:text-white overflow-x-hidden min-h-screen">
      <AnimatePresence mode="wait">
        {!booted ? (
          <MainframeBootScreen key="bootloader" onComplete={() => setBooted(true)} />
        ) : (
          <motion.div
            key="portal-interface"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative min-h-screen"
          >
            {/* 3D Kinetic background canvas */}
            <QuantumCanvas />

            {/* Transparent float cockpit Navbar HUD */}
            <QuantumNavbar />

            {/* Vertically stacked system segments */}
            <main className="relative z-10 pt-16">
              <Hero />
              <EventsArena />
              <Workshops />
              <AboutUs />
              <QuantumMainframe />
              <HelpSection />
            </main>

            {/* Floating retro command terminal */}
            <AITerminal />

            {/* Humble human-readable system indicators */}
            <div className="fixed bottom-4 left-6 z-30 font-mono text-[9px] text-slate-600 hidden md:block select-none pointer-events-none">
              PORTAL SOURCE LINK: SECURE // CORE STABLE
            </div>
            <div className="fixed bottom-4 right-6 z-30 font-mono text-[9px] text-slate-600 hidden md:block select-none pointer-events-none text-right">
              &copy; 2026 TECHFEST PORTAL // ACTIVE OPERATIONS
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Home() {
  return (
    <AppProvider>
      <MainframePortal />
    </AppProvider>
  );
}
