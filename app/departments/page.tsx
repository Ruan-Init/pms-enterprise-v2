"use client";
import { useState, useMemo } from "react";
import AppLayout from "@/components/AppLayout";
import Header from "@/components/Header";
import { useI18n } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from "recharts";

const COLORS = ["#3b82f6","#10b981","#8b5cf6","#f97316","#f43f5e","#06b6d4","#6366f1","#14b8a6"];

export default function DepartmentsPage() {
  const { t } = useI18n();
  const { employees, companies } = useStore();
  const [selectedCompany, setSelectedCompany] = useState("all");

  const deptMap = useMemo(() => {
    const map: Record<string, { count: number; active: number; companyId: string; companyName: string }> = {};
    employees.forEach(e => {
      if (!e.department) return;
      const key = `${e.companyId}::${e.department}`;
      if (!map[key]) map[key] = { count:0, active:0, companyId:e.companyId, companyName:e.companyName };
      map[key].count++;
      if (e.status === "active") map[key].active++;
    });
    return map;
  }, [employees]);

  const depts = useMemo(() =>
    Object.entries(deptMap)
      .filter(([,v]) => selectedCompany === "all" || v.companyId === selectedCompany)
      .map(([key, v]) => ({ key, name: key.split("::")[1], ...v }))
      .sort((a,b) => b.count - a.count),
    [deptMap, selectedCompany]
  );

  const chartData = depts.slice(0, 10).map(d => ({ name: d.name, count: d.count }));
  const tt = { contentStyle: { background:"var(--bg-secondary)", border:"1px solid var(--border-color)", borderRadius:10, color:"var(--text-primary)", fontSize:12 } };

  return (
    <AppLayout>
      <Header title={t("nav.departments")} subtitle="Gerencie os departamentos por empresa" />
      <div className="flex-1 overflow-auto p-4 md:p-6 space-y-4">

        {/* Filter */}
        <div className="flex items-center gap-3 flex-wrap">
          <label className="text-sm font-medium" style={{ color:"var(--text-secondary)" }}>{t("employees.company")}:</label>
          <select className="pms-input" style={{ width:"auto", minWidth:160 }} value={selectedCompany} onChange={e=>setSelectedCompany(e.target.value)}>
            <option value="all">Todas</option>
            {companies.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <div className="text-xs" style={{ color:"var(--text-secondary)" }}>
            <i className="pi pi-sitemap mr-1"/>{depts.length} departamentos · {depts.reduce((a,d)=>a+d.count,0)} funcionários
          </div>
        </div>

        {/* Chart */}
        {chartData.length > 0 && (
          <div className="card p-4 md:p-5">
            <h3 className="font-semibold text-sm mb-4" style={{ color:"var(--text-primary)" }}>Funcionários por Departamento</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={chartData} margin={{ left:-10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)"/>
                <XAxis dataKey="name" tick={{ fontSize:11, fill:"var(--text-secondary)" }} />
                <YAxis tick={{ fontSize:11, fill:"var(--text-secondary)" }} />
                <Tooltip {...tt} />
                <Bar dataKey="count" radius={[6,6,0,0]} name="Funcionários">
                  {chartData.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}

        {/* Cards grid */}
        {depts.length === 0 ? (
          <div className="card"><div className="empty-state"><i className="pi pi-sitemap text-4xl" style={{ color:"var(--text-secondary)"}}/><p style={{ color:"var(--text-secondary)" }}>Nenhum departamento encontrado</p></div></div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 md:gap-4">
            {depts.map((dept, i) => {
              const pct = dept.count > 0 ? Math.round((dept.active / dept.count) * 100) : 0;
              return (
                <div key={dept.key} className="card card-hover p-4 md:p-5">
                  <div className="flex items-start justify-between mb-3">
                    <div className="w-10 h-10 rounded-xl text-white text-sm flex items-center justify-center flex-shrink-0"
                      style={{ background: COLORS[i % COLORS.length] }}>
                      <i className="pi pi-sitemap"/>
                    </div>
                    <span className="text-xs px-2 py-1 rounded-full font-semibold" style={{ background:"var(--accent-lighter)", color:"var(--accent-dark)" }}>
                      {dept.count} func.
                    </span>
                  </div>
                  <h4 className="font-semibold text-sm mb-1" style={{ color:"var(--text-primary)" }}>{dept.name}</h4>
                  <p className="text-xs mb-3 flex items-center gap-1" style={{ color:"var(--text-secondary)" }}>
                    <i className="pi pi-building text-xs"/>{dept.companyName}
                  </p>
                  <div className="flex items-center justify-between text-xs mb-2" style={{ color:"var(--text-secondary)" }}>
                    <span><i className="pi pi-check-circle text-emerald-500 mr-1"/>{dept.active} ativos</span>
                    <span className="font-semibold" style={{ color:"var(--text-primary)" }}>{pct}%</span>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ background:"var(--bg-tertiary)" }}>
                    <div className="h-full rounded-full transition-all duration-700" style={{ width:`${pct}%`, background:`${COLORS[i%COLORS.length]}` }}/>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
