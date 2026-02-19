"use client";
interface Props {
  title: string; value: string | number; icon: string;
  change?: string; changeType?: "up" | "down"; gradient: string;
}
export default function StatCard({ title, value, icon, change, changeType, gradient }: Props) {
  return (
    <div className="card card-hover p-4 md:p-5 anim-fade">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium mb-1 truncate" style={{ color: "var(--text-secondary)" }}>{title}</p>
          <p className="text-2xl md:text-3xl font-bold" style={{ color: "var(--text-primary)" }}>{value}</p>
          {change && (
            <div className="flex items-center gap-1 mt-1.5 flex-wrap">
              <i className={`pi text-xs ${changeType === "up" ? "pi-arrow-up text-emerald-500" : "pi-arrow-down text-red-500"}`} />
              <span className={`text-xs font-semibold ${changeType === "up" ? "text-emerald-500" : "text-red-500"}`}>{change}</span>
              <span className="text-xs" style={{ color: "var(--text-secondary)" }}>vs mês anterior</span>
            </div>
          )}
        </div>
        <div className={`w-11 h-11 md:w-12 md:h-12 rounded-xl ${gradient} flex items-center justify-center flex-shrink-0 shadow-lg`}>
          <i className={`pi ${icon} text-white text-lg`} />
        </div>
      </div>
    </div>
  );
}
