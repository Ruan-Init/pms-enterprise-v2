"use client";
import { useTheme } from "@/lib/theme";
import { useI18n } from "@/lib/i18n";

type Language = "pt" | "en" | "el";

const LANGS: { value: Language; flag: string; label: string }[] = [
  { value: "pt", flag: "🇧🇷", label: "PT" },
  { value: "en", flag: "🇺🇸", label: "EN" },
  { value: "el", flag: "🇬🇷", label: "EL" },
];

export default function Header({ title, subtitle }: { title: string; subtitle?: string }) {
  const { mode, toggleMode } = useTheme();
  const { language, setLanguage } = useI18n();

  return (
    <header className="app-header flex items-center justify-between px-4 md:px-6 h-14 md:h-16 flex-shrink-0 gap-3">
      <div className="min-w-0">
        <h1 className="text-base md:text-lg font-bold truncate" style={{ color: "var(--text-primary)" }}>{title}</h1>
        {subtitle && <p className="text-xs truncate hidden sm:block" style={{ color: "var(--text-secondary)" }}>{subtitle}</p>}
      </div>

      <div className="flex items-center gap-1.5 md:gap-2 flex-shrink-0">
        {/* Lang */}
        <div className="flex items-center gap-0.5 rounded-lg border p-0.5" style={{ borderColor: "var(--border-color)", background: "var(--bg-tertiary)" }}>
          {LANGS.map(l => (
            <button
              key={l.value}
              onClick={() => setLanguage(l.value)}
              className={`px-2 py-1 rounded-md text-xs font-semibold transition-all ${
                language === l.value
                  ? "text-white"
                  : "hover:bg-white/20"
              }`}
              style={language === l.value ? { background: "var(--accent)" } : { color: "var(--text-secondary)" }}
            >
              <span className="hidden sm:inline">{l.flag} </span>{l.label}
            </button>
          ))}
        </div>

        {/* Dark mode */}
        <button
          onClick={toggleMode}
          className="btn-icon"
          style={{ color: "var(--text-secondary)" }}
          title={mode === "dark" ? "Modo Claro" : "Modo Escuro"}
        >
          <i className={`pi ${mode === "dark" ? "pi-sun" : "pi-moon"} text-base`} />
        </button>

        {/* Notifications */}
        <button className="btn-icon relative" style={{ color: "var(--text-secondary)" }}>
          <i className="pi pi-bell text-base" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>
      </div>
    </header>
  );
}
