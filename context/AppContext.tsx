'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface ThemePreset {
  name: string;
  glow: string;     // Tailwind classes for drop shadow / glow
  text: string;     // Tailwind text color
  border: string;   // Tailwind border color
  bg: string;       // Tailwind bg color or border-glow combinations
  badge: string;    // Tailwind badge style
  hex: string;      // RGB helper for custom canvas integrations
  shadowHex: string; // Shadow hex color
}

export const THEME_PRESETS: Record<string, ThemePreset> = {
  cyan: {
    name: "Cosmic Cyan (Sub-Zero)",
    glow: "shadow-[0_0_20px_rgba(6,182,212,0.15)] border-cyan-500/30 hover:border-cyan-400 hover:shadow-[0_0_25px_rgba(6,182,212,0.3)]",
    text: "text-cyan-400",
    border: "border-cyan-500",
    bg: "bg-cyan-950/20",
    badge: "bg-cyan-500/10 text-cyan-400 border-cyan-500/30",
    hex: "#06b6d4",
    shadowHex: "rgba(6, 182, 212, 0.4)"
  },
  violet: {
    name: "Quantum Violet (Dark Matter)",
    glow: "shadow-[0_0_20px_rgba(139,92,246,0.15)] border-violet-500/30 hover:border-violet-400 hover:shadow-[0_0_25px_rgba(139,92,246,0.3)]",
    text: "text-violet-400",
    border: "border-violet-500",
    bg: "bg-violet-950/20",
    badge: "bg-violet-500/10 text-violet-400 border-violet-500/30",
    hex: "#8b5cf6",
    shadowHex: "rgba(139, 92, 246, 0.4)"
  },
  amber: {
    name: "Nova Amber (Fusion Rail)",
    glow: "shadow-[0_0_20px_rgba(245,158,11,0.15)] border-amber-500/30 hover:border-amber-400 hover:shadow-[0_0_25px_rgba(245,158,11,0.3)]",
    text: "text-amber-400",
    border: "border-amber-500",
    bg: "bg-amber-950/20",
    badge: "bg-amber-500/10 text-amber-400 border-amber-500/30",
    hex: "#f59e0b",
    shadowHex: "rgba(245, 158, 11, 0.4)"
  },
  green: {
    name: "Matrix Emerald (Hyper-Gate)",
    glow: "shadow-[0_0_20px_rgba(16,185,129,0.15)] border-emerald-500/30 hover:border-emerald-400 hover:shadow-[0_0_25px_rgba(16,185,129,0.3)]",
    text: "text-emerald-400",
    border: "border-emerald-500",
    bg: "bg-emerald-950/20",
    badge: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    hex: "#10b981",
    shadowHex: "rgba(16, 185, 129, 0.4)"
  }
};

interface AppContextType {
  activeSection: string;
  setActiveSection: (section: string) => void;
  terminalOpen: boolean;
  setTerminalOpen: (open: boolean) => void;
  themePreset: ThemePreset;
  setThemePresetKey: (key: string) => void;
  themePresetKey: string;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [terminalOpen, setTerminalOpen] = useState<boolean>(false);
  const [themePresetKey, setThemePresetKey] = useState<string>('cyan');

  // Sync scroll positioning to trigger active state automatically
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'events', 'workshops', 'about', 'mainframe', 'faq'];
      const scrollPos = window.scrollY + 200; // Offset for better triggering

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const themePreset = THEME_PRESETS[themePresetKey] || THEME_PRESETS.cyan;

  const handleSetThemePresetKey = (key: string) => {
    if (THEME_PRESETS[key]) {
      setThemePresetKey(key);
    }
  };

  return (
    <AppContext.Provider
      value={{
        activeSection,
        setActiveSection,
        terminalOpen,
        setTerminalOpen,
        themePreset,
        setThemePresetKey: handleSetThemePresetKey,
        themePresetKey,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
