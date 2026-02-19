"use client";
import { useState, useEffect } from "react";
import Sidebar from "./Sidebar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) setCollapsed(false);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: "var(--bg-primary)" }}>
      {/* Mobile overlay */}
      {isMobile && mobileOpen && (
        <div className="mobile-overlay" onClick={() => setMobileOpen(false)} />
      )}

      {/* Sidebar — always rendered, positioned differently on mobile */}
      <div
        className={`
          ${isMobile
            ? `fixed top-0 left-0 h-full z-50 transition-transform duration-300 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`
            : "relative flex-shrink-0 h-full"
          }
        `}
        style={{ width: isMobile ? 240 : collapsed ? 64 : 240 }}
      >
        <Sidebar
          collapsed={!isMobile && collapsed}
          onToggle={() => isMobile ? setMobileOpen(false) : setCollapsed(!collapsed)}
          isMobile={isMobile}
        />
      </div>

      {/* Main */}
      <main className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Mobile top bar */}
        {isMobile && (
          <div className="app-header flex items-center gap-3 px-4 h-14 flex-shrink-0">
            <button
              onClick={() => setMobileOpen(true)}
              className="btn-icon btn-icon-blue"
            >
              <i className="pi pi-bars text-lg" style={{ color: "var(--text-primary)" }} />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background: "var(--accent)" }}>
                <i className="pi pi-briefcase text-white text-xs" />
              </div>
              <span className="font-bold text-sm" style={{ color: "var(--text-primary)" }}>PMS Enterprise</span>
            </div>
          </div>
        )}
        {children}
      </main>
    </div>
  );
}
