"use client";
import AppLayout from "@/components/AppLayout";
import Header from "@/components/Header";
import { useI18n } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, AreaChart, Area,
} from "recharts";

const COLORS = ["#10b981","#ef4444","#f59e0b","#3b82f6","#8b5cf6","#06b6d4"];
const MONTHS = ["Jan","Fev","Mar","Abr","Mai","Jun"];

export default function ReportsPage() {
  const { t } = useI18n();
  const { companies, employees } = useStore();

  const activeEmp = employees.filter(e=>e.status==="active").length;
  const inactiveEmp = employees.filter(e=>e.status==="inactive").length;
  const onLeaveEmp = employees.filter(e=>e.status==="on-leave").length;
  const avgSalary = employees.length ? Math.round(employees.reduce((a,e)=>a+e.salary,0)/employees.length) : 0;
  const fmtCurrency = (v: number) => new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL",maximumFractionDigits:0}).format(v);

  const statusData = [
    { name:t("employees.active"),   value:activeEmp },
    { name:t("employees.inactive"), value:inactiveEmp },
    { name:t("employees.onLeave"),  value:onLeaveEmp },
  ].filter(d=>d.value>0);

  // Salary by dept
  const deptSalary: Record<string,number[]> = {};
  employees.forEach(e=>{ if(e.department){(deptSalary[e.department]=deptSalary[e.department]||[]).push(e.salary);} });
  const salaryByDept = Object.entries(deptSalary).slice(0,6).map(([dept,salaries])=>({
    dept, avg: Math.round(salaries.reduce((a,s)=>a+s,0)/salaries.length)
  })).sort((a,b)=>b.avg-a.avg);

  const growthData = MONTHS.map((month,i)=>({
    month,
    funcionarios: Math.min(employees.length, Math.round(employees.length * (0.5 + i * 0.1))),
    empresas: Math.min(companies.length, Math.round(companies.length * (0.6 + i * 0.07))),
  }));

  const tt = { contentStyle: { background:"var(--bg-secondary)", border:"1px solid var(--border-color)", borderRadius:10, color:"var(--text-primary)", fontSize:12 } };

  return (
    <AppLayout>
      <Header title={t("nav.reports")} subtitle="Análises e métricas do sistema" />
      <div className="flex-1 overflow-auto p-4 md:p-6 space-y-4">

        {/* KPIs */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-3">
          {[
            { label:"Funcionários Ativos", value:activeEmp, icon:"pi-users", color:"#10b981", sub:`${employees.length} total` },
            { label:"Taxa de Atividade",   value:`${employees.length?Math.round((activeEmp/employees.length)*100):0}%`, icon:"pi-chart-pie", color:"var(--accent)", sub:"do quadro" },
            { label:"Salário Médio",       value:fmtCurrency(avgSalary), icon:"pi-dollar", color:"#8b5cf6", sub:"por funcionário" },
            { label:"Empresas Ativas",     value:companies.filter(c=>c.status==="active").length, icon:"pi-building", color:"#f97316", sub:`de ${companies.length} total` },
          ].map(kpi=>(
            <div key={kpi.label} className="card p-4">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ background:kpi.color+"22" }}>
                  <i className={`pi ${kpi.icon} text-sm`} style={{ color:kpi.color }}/>
                </div>
                <span className="text-xs font-medium" style={{ color:"var(--text-secondary)" }}>{kpi.label}</span>
              </div>
              <p className="text-xl md:text-2xl font-bold" style={{ color:"var(--text-primary)" }}>{kpi.value}</p>
              <p className="text-xs mt-1" style={{ color:"var(--text-secondary)" }}>{kpi.sub}</p>
            </div>
          ))}
        </div>

        {/* Charts row 1 */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-3 md:gap-4">
          <div className="card p-4 md:p-5">
            <h3 className="font-semibold text-sm mb-4" style={{ color:"var(--text-primary)" }}>Evolução de Crescimento</h3>
            <ResponsiveContainer width="100%" height={210}>
              <AreaChart data={growthData}>
                <defs>
                  <linearGradient id="gA" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--accent)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)"/>
                <XAxis dataKey="month" tick={{ fontSize:11, fill:"var(--text-secondary)" }}/>
                <YAxis tick={{ fontSize:11, fill:"var(--text-secondary)" }}/>
                <Tooltip {...tt}/>
                <Legend/>
                <Area type="monotone" dataKey="funcionarios" stroke="var(--accent)" fill="url(#gA)" strokeWidth={2} name="Funcionários"/>
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="card p-4 md:p-5">
            <h3 className="font-semibold text-sm mb-4" style={{ color:"var(--text-primary)" }}>Salário Médio por Departamento</h3>
            <ResponsiveContainer width="100%" height={210}>
              <BarChart data={salaryByDept} layout="vertical" margin={{ left:0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)"/>
                <XAxis type="number" tick={{ fontSize:10, fill:"var(--text-secondary)" }} tickFormatter={v=>`R$${(v/1000).toFixed(0)}k`}/>
                <YAxis type="category" dataKey="dept" tick={{ fontSize:11, fill:"var(--text-secondary)" }} width={80}/>
                <Tooltip {...tt} formatter={(v:any)=>[fmtCurrency(v),"Salário Médio"]}/>
                <Bar dataKey="avg" radius={[0,6,6,0]} fill="var(--accent)" name="Salário Médio"/>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Charts row 2 */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-3 md:gap-4">
          <div className="card p-4 md:p-5">
            <h3 className="font-semibold text-sm mb-4" style={{ color:"var(--text-primary)" }}>Status dos Funcionários</h3>
            <div className="flex flex-col md:flex-row items-center gap-4">
              <ResponsiveContainer width="100%" height={200}>
                <PieChart>
                  <Pie data={statusData} cx="50%" cy="50%" outerRadius={80} dataKey="value" label={({name,value})=>`${name}: ${value}`} labelLine={false}>
                    {statusData.map((_,i)=><Cell key={i} fill={COLORS[i%COLORS.length]}/>)}
                  </Pie>
                  <Tooltip {...tt}/>
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card p-4 md:p-5">
            <h3 className="font-semibold text-sm mb-4" style={{ color:"var(--text-primary)" }}>Status das Empresas</h3>
            <div className="space-y-4 mt-4">
              {[
                { label:t("companies.active"),   value:companies.filter(c=>c.status==="active").length,   color:"#10b981" },
                { label:t("companies.inactive"), value:companies.filter(c=>c.status==="inactive").length, color:"#ef4444" },
              ].map(item=>{
                const pct = companies.length ? Math.round((item.value/companies.length)*100) : 0;
                return (
                  <div key={item.label}>
                    <div className="flex justify-between text-sm mb-2">
                      <span style={{ color:"var(--text-primary)" }}>{item.label}</span>
                      <span className="font-semibold" style={{ color:"var(--text-primary)" }}>{item.value} ({pct}%)</span>
                    </div>
                    <div className="h-3 rounded-full overflow-hidden" style={{ background:"var(--bg-tertiary)" }}>
                      <div className="h-full rounded-full transition-all duration-700" style={{ width:`${pct}%`, background:item.color }}/>
                    </div>
                  </div>
                );
              })}

              <div className="pt-4 border-t" style={{ borderColor:"var(--border-color)" }}>
                <h4 className="text-xs font-semibold mb-3 uppercase tracking-wide" style={{ color:"var(--text-secondary)" }}>Top Empresas por Funcionários</h4>
                <div className="space-y-2">
                  {[...companies].sort((a,b)=>b.employeeCount-a.employeeCount).slice(0,4).map((c,i)=>(
                    <div key={c.id} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background:COLORS[i%COLORS.length] }}/>
                        <span className="truncate max-w-[160px]" style={{ color:"var(--text-secondary)" }}>{c.name}</span>
                      </div>
                      <span className="font-semibold ml-2" style={{ color:"var(--text-primary)" }}>{c.employeeCount}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </AppLayout>
  );
}
