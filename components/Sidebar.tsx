"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useI18n } from "@/lib/i18n";
import { useTheme } from "@/lib/theme";

const NAV = [
  { key: "dashboard",   href: "/dashboard",   icon: "pi-home" },
  { key: "companies",   href: "/companies",    icon: "pi-building" },
  { key: "employees",   href: "/employees",    icon: "pi-users" },
  { key: "departments", href: "/departments",  icon: "pi-sitemap" },
  { key: "reports",     href: "/reports",      icon: "pi-chart-bar" },
  { key: "settings",    href: "/settings",     icon: "pi-cog" },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
  isMobile: boolean;
}

export default function Sidebar({ collapsed, onToggle, isMobile }: SidebarProps) {
  const pathname = usePathname();
  const { t } = useI18n();

  const show = isMobile || !collapsed;

  return (
    <aside className="sidebar flex flex-col h-full" style={{ width: "100%" }}>
      {/* Logo area */}
      <div className="flex items-center justify-between px-4 h-16 border-b border-white/8 flex-shrink-0">
        {show && (
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "var(--accent)" }}>
              <i className="pi pi-briefcase text-white text-sm" />
            </div>
            <div className="min-w-0">
              <span className="text-white font-bold text-sm">PMS</span>
              <span className="font-bold text-sm" style={{ color: "var(--accent-light)" }}> Enterprise</span>
            </div>
          </div>
        )}
        {!show && (
          <div className="w-8 h-8 rounded-lg flex items-center justify-center mx-auto flex-shrink-0" style={{ background: "var(--accent)" }}>
            <i className="pi pi-briefcase text-white text-sm" />
          </div>
        )}
        <button
          onClick={onToggle}
          className="text-slate-400 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/10 flex-shrink-0 ml-auto"
          title={collapsed ? "Expandir" : "Colapsar"}
        >
          <i className={`pi text-sm ${isMobile ? "pi-times" : collapsed ? "pi-angle-right" : "pi-angle-left"}`} />
        </button>
      </div>

      {/* Nav links */}
      <nav className="flex-1 py-5 px-2 space-y-0.5 overflow-y-auto">
        {NAV.map(item => {
          const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.key}
              href={item.href}
              onClick={() => isMobile && onToggle()}
              title={!show ? t(`nav.${item.key}`) : undefined}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 group ${
                show ? "" : "justify-center"
              } ${active ? "sidebar-link-active" : "text-slate-400 hover:text-white hover:bg-white/10"}`}
            >
              <i className={`pi ${item.icon} text-base transition-transform group-hover:scale-105 flex-shrink-0`} />
              {show && <span className="text-sm font-medium truncate">{t(`nav.${item.key}`)}</span>}
            </Link>
          );
        })}
      </nav>

      {/* User */}
      <div className="p-3 border-t border-white/8 flex-shrink-0">
        <div className={`flex items-center gap-3 ${!show ? "justify-center" : ""}`}>
          <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
            style={{ background: "var(--accent-gradient)" }}>
            AD
          </div>
          {show && (
            <div className="min-w-0">
              <p className="text-white text-xs font-semibold truncate">Administrador</p>
              <p className="text-slate-400 text-xs truncate">admin@pms.com</p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
