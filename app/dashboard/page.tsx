"use client";
import AppLayout from "@/components/AppLayout";
import Header from "@/components/Header";
import StatCard from "@/components/StatCard";
import { useI18n } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, AreaChart, Area, Legend,
} from "recharts";

const COLORS = ["#3b82f6","#10b981","#8b5cf6","#f97316","#f43f5e","#06b6d4"];

const monthlyData = [
  { month:"Jan", empresas:4, funcionarios:320 },
  { month:"Fev", empresas:5, funcionarios:420 },
  { month:"Mar", empresas:5, funcionarios:490 },
  { month:"Abr", empresas:6, funcionarios:580 },
  { month:"Mai", empresas:6, funcionarios:630 },
  { month:"Jun", empresas:6, funcionarios:767 },
];

export default function Dashboard() {
  const { t } = useI18n();
  const { companies, employees } = useStore();

  const activeCompanies = companies.filter(c => c.status === "active").length;
  const activeEmployees = employees.filter(e => e.status === "active").length;

  const deptMap: Record<string, number> = {};
  employees.forEach(e => { if (e.department) deptMap[e.department] = (deptMap[e.department] || 0) + 1; });
  const deptData = Object.entries(deptMap).slice(0, 6).map(([dept, count]) => ({ dept, count }));

  const recentActivity = [
    { action: "Empresa adicionada", name: companies[0]?.name || "—", time: "2 min", icon: "pi-building", color: "#10b981" },
    { action: "Funcionário editado",  name: employees[0]?.name || "—", time: "15 min", icon: "pi-user-edit", color: "var(--accent)" },
    { action: "Funcionário admitido", name: employees[1]?.name || "—", time: "1h", icon: "pi-user-plus", color: "#8b5cf6" },
    { action: "Empresa atualizada",   name: companies[1]?.name || "—", time: "3h", icon: "pi-pencil", color: "#f97316" },
    { action: "Funcionário desligado",name: employees.find(e=>e.status==="inactive")?.name || "—", time: "1d", icon: "pi-user-minus", color: "#ef4444" },
  ];

  const tt = { contentStyle: { background: "var(--bg-secondary)", border: "1px solid var(--border-color)", borderRadius: 10, color: "var(--text-primary)", fontSize: 12 } };

  return (
    <AppLayout>
      <Header title={t("dashboard.title")} subtitle={t("dashboard.subtitle")} />
      <div className="flex-1 overflow-auto p-4 md:p-6 space-y-4 md:space-y-6">

        {/* Stats */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 md:gap-4">
          <StatCard title={t("dashboard.totalCompanies")} value={companies.length} icon="pi-building" change={`${activeCompanies} ativas`} changeType="up" gradient="grad-blue" />
          <StatCard title={t("dashboard.totalEmployees")} value={employees.length} icon="pi-users" change={`${activeEmployees} ativos`} changeType="up" gradient="grad-green" />
          <StatCard title={t("dashboard.activeDepartments")} value={Object.keys(deptMap).length} icon="pi-sitemap" change="+2 este mês" changeType="up" gradient="grad-purple" />
          <StatCard title={t("dashboard.monthlyGrowth")} value="4.2%" icon="pi-chart-line" change="+1.1%" changeType="up" gradient="grad-orange" />
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-3 md:gap-4">
          <div className="card p-4 md:p-5 xl:col-span-2">
            <h3 className="font-semibold text-sm mb-4" style={{ color: "var(--text-primary)" }}>{t("dashboard.companyGrowth")}</h3>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="gE" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="var(--accent)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gF" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: "var(--text-secondary)" }} />
                <YAxis tick={{ fontSize: 11, fill: "var(--text-secondary)" }} />
                <Tooltip {...tt} />
                <Legend />
                <Area type="monotone" dataKey="empresas" stroke="var(--accent)" fill="url(#gE)" strokeWidth={2} name="Empresas" />
                <Area type="monotone" dataKey="funcionarios" stroke="#10b981" fill="url(#gF)" strokeWidth={2} name="Funcionários" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="card p-4 md:p-5">
            <h3 className="font-semibold text-sm mb-3" style={{ color: "var(--text-primary)" }}>{t("dashboard.employeesByDept")}</h3>
            <ResponsiveContainer width="100%" height={180}>
              <PieChart>
                <Pie data={deptData} cx="50%" cy="50%" innerRadius={50} outerRadius={75} dataKey="count" nameKey="dept">
                  {deptData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip {...tt} formatter={(v: any, n: any) => [v, n]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1.5 mt-2">
              {deptData.map((item, i) => (
                <div key={i} className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: COLORS[i % COLORS.length] }} />
                    <span className="truncate max-w-[100px]" style={{ color: "var(--text-secondary)" }}>{item.dept}</span>
                  </div>
                  <span className="font-semibold" style={{ color: "var(--text-primary)" }}>{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
          {/* Top companies */}
          <div className="card p-4 md:p-5">
            <h3 className="font-semibold text-sm mb-4" style={{ color: "var(--text-primary)" }}>{t("dashboard.topCompanies")}</h3>
            <div className="space-y-3">
              {[...companies].sort((a,b) => b.employeeCount - a.employeeCount).slice(0,5).map((c,i) => (
                <div key={c.id} className="flex items-center gap-3">
                  <span className="text-xs font-bold w-4 text-right flex-shrink-0" style={{ color: "var(--text-secondary)" }}>{i+1}</span>
                  <div className="w-8 h-8 rounded-lg text-white text-xs font-bold flex items-center justify-center flex-shrink-0"
                    style={{ background: `${COLORS[i % COLORS.length]}cc` }}>{c.name[0]}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate" style={{ color: "var(--text-primary)" }}>{c.name}</p>
                    <p className="text-xs truncate" style={{ color: "var(--text-secondary)" }}>{c.industry}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm font-bold" style={{ color: "var(--text-primary)" }}>{c.employeeCount}</p>
                    <p className="text-xs" style={{ color: "var(--text-secondary)" }}>func.</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent activity */}
          <div className="card p-4 md:p-5">
            <h3 className="font-semibold text-sm mb-4" style={{ color: "var(--text-primary)" }}>{t("dashboard.recentActivity")}</h3>
            <div className="space-y-3">
              {recentActivity.map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                    style={{ background: item.color + "22" }}>
                    <i className={`pi ${item.icon} text-sm`} style={{ color: item.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm" style={{ color: "var(--text-primary)" }}>
                      <span className="font-medium">{item.action}:</span>{" "}
                      <span style={{ color: "var(--text-secondary)" }}>{item.name}</span>
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: "var(--text-secondary)" }}>{item.time} atrás</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </AppLayout>
  );
}
