"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

export type ThemeMode = "light" | "dark";
export type AccentColor = "blue" | "purple" | "emerald" | "rose" | "orange" | "cyan" | "indigo" | "teal";

export const ACCENT_COLORS: Record<AccentColor, {
  label: string; hex: string; hexDark: string; hexLight: string; hexLighter: string;
  gradient: string;
}> = {
  blue:    { label: "Azul",     hex: "#3b82f6", hexDark: "#1d4ed8", hexLight: "#60a5fa", hexLighter: "#dbeafe", gradient: "linear-gradient(135deg,#3b82f6,#1d4ed8)" },
  purple:  { label: "Roxo",     hex: "#8b5cf6", hexDark: "#6d28d9", hexLight: "#a78bfa", hexLighter: "#ede9fe", gradient: "linear-gradient(135deg,#8b5cf6,#6d28d9)" },
  emerald: { label: "Verde",    hex: "#10b981", hexDark: "#047857", hexLight: "#34d399", hexLighter: "#d1fae5", gradient: "linear-gradient(135deg,#10b981,#047857)" },
  rose:    { label: "Rosa",     hex: "#f43f5e", hexDark: "#be123c", hexLight: "#fb7185", hexLighter: "#ffe4e6", gradient: "linear-gradient(135deg,#f43f5e,#be123c)" },
  orange:  { label: "Laranja",  hex: "#f97316", hexDark: "#c2410c", hexLight: "#fb923c", hexLighter: "#ffedd5", gradient: "linear-gradient(135deg,#f97316,#c2410c)" },
  cyan:    { label: "Ciano",    hex: "#06b6d4", hexDark: "#0e7490", hexLight: "#22d3ee", hexLighter: "#cffafe", gradient: "linear-gradient(135deg,#06b6d4,#0e7490)" },
  indigo:  { label: "Índigo",   hex: "#6366f1", hexDark: "#4338ca", hexLight: "#818cf8", hexLighter: "#e0e7ff", gradient: "linear-gradient(135deg,#6366f1,#4338ca)" },
  teal:    { label: "Teal",     hex: "#14b8a6", hexDark: "#0f766e", hexLight: "#2dd4bf", hexLighter: "#ccfbf1", gradient: "linear-gradient(135deg,#14b8a6,#0f766e)" },
};

interface ThemeContextType {
  mode: ThemeMode;
  accent: AccentColor;
  toggleMode: () => void;
  setAccent: (color: AccentColor) => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

function applyAccent(color: AccentColor) {
  const cfg = ACCENT_COLORS[color];
  const r = document.documentElement;
  r.style.setProperty("--accent",          cfg.hex);
  r.style.setProperty("--accent-dark",     cfg.hexDark);
  r.style.setProperty("--accent-light",    cfg.hexLight);
  r.style.setProperty("--accent-lighter",  cfg.hexLighter);
  r.style.setProperty("--accent-gradient", cfg.gradient);
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode]     = useState<ThemeMode>("light");
  const [accent, setAccSt]  = useState<AccentColor>("blue");

  useEffect(() => {
    const m = (localStorage.getItem("pms-mode") as ThemeMode) || "light";
    const a = (localStorage.getItem("pms-accent") as AccentColor) || "blue";
    setMode(m); setAccSt(a);
    document.documentElement.classList.toggle("dark", m === "dark");
    applyAccent(a);
  }, []);

  const toggleMode = useCallback(() => {
    setMode(prev => {
      const next = prev === "light" ? "dark" : "light";
      localStorage.setItem("pms-mode", next);
      document.documentElement.classList.toggle("dark", next === "dark");
      return next;
    });
  }, []);

  const setAccent = useCallback((color: AccentColor) => {
    setAccSt(color);
    localStorage.setItem("pms-accent", color);
    applyAccent(color);
  }, []);

  return (
    <ThemeContext.Provider value={{ mode, accent, toggleMode, setAccent }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside ThemeProvider");
  return ctx;
}
