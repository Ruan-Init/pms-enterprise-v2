"use client";
import { useState, useMemo } from "react";
import AppLayout from "@/components/AppLayout";
import Header from "@/components/Header";
import Modal from "@/components/Modal";
import ConfirmDialog from "@/components/ConfirmDialog";
import StatusBadge from "@/components/StatusBadge";
import Field from "@/components/Field";
import { useI18n } from "@/lib/i18n";
import { useStore } from "@/lib/store";
import { useToast } from "@/lib/toast";
import { Employee } from "@/lib/data";

type FormData = Omit<Employee, "id" | "createdAt">;
const EMPTY: FormData = { name:"",email:"",phone:"",position:"",department:"",companyId:"",companyName:"",salary:0,hireDate:"",status:"active" };
const DEPTS = ["Engenharia","Produto","Design","Marketing","Vendas","Financeiro","RH","Operações","Jurídico","TI","Infraestrutura","Logística","Clínica","Campo","Educação"];
const PAGE_SIZE = 8;
const AVATAR_COLORS = ["from-blue-500 to-indigo-600","from-emerald-500 to-teal-600","from-purple-500 to-violet-600","from-orange-500 to-amber-600","from-rose-500 to-pink-600","from-cyan-500 to-sky-600"];
const fmtSalary = (v: number) => new Intl.NumberFormat("pt-BR",{style:"currency",currency:"BRL"}).format(v);
const initials = (name: string) => name.split(" ").slice(0,2).map(n=>n[0]).join("").toUpperCase();

export default function EmployeesPage() {
  const { t } = useI18n();
  const { employees, companies, addEmployee, updateEmployee, deleteEmployee } = useStore();
  const { showToast } = useToast();

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all"|"active"|"inactive"|"on-leave">("all");
  const [filterCompany, setFilterCompany] = useState("all");
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [viewModal, setViewModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [editing, setEditing] = useState<Employee|null>(null);
  const [viewing, setViewing] = useState<Employee|null>(null);
  const [deleting, setDeleting] = useState<Employee|null>(null);
  const [form, setForm] = useState<FormData>(EMPTY);
  const [errors, setErrors] = useState<Record<string,string>>({});

  const filtered = useMemo(() => employees.filter(e => {
    const s = search.toLowerCase();
    const match = !s || e.name.toLowerCase().includes(s) || e.email.toLowerCase().includes(s)
      || e.position.toLowerCase().includes(s) || e.department.toLowerCase().includes(s);
    return match && (filterStatus==="all"||e.status===filterStatus) && (filterCompany==="all"||e.companyId===filterCompany);
  }), [employees, search, filterStatus, filterCompany]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);

  const openAdd = () => { setEditing(null); setForm(EMPTY); setErrors({}); setModalOpen(true); };
  const openEdit = (e: Employee) => { setEditing(e); const {id,createdAt,...r}=e; setForm(r); setErrors({}); setModalOpen(true); };
  const openView = (e: Employee) => { setViewing(e); setViewModal(true); };
  const openDelete = (e: Employee) => { setDeleting(e); setDeleteModal(true); };

  const validate = () => {
    const err: Record<string,string> = {};
    if (!form.name.trim()) err.name = t("common.required");
    if (!form.email.trim()) err.email = t("common.required");
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) err.email = t("common.invalidEmail");
    if (!form.position.trim()) err.position = t("common.required");
    if (!form.companyId) err.companyId = t("common.required");
    return err;
  };

  const handleSave = () => {
    const err = validate();
    if (Object.keys(err).length) { setErrors(err); return; }
    const company = companies.find(c=>c.id===form.companyId);
    const data = { ...form, companyName: company?.name || form.companyName };
    if (editing) {
      updateEmployee(editing.id, data);
      showToast("Funcionário atualizado com sucesso!");
    } else {
      addEmployee(data);
      showToast("Funcionário criado com sucesso!");
    }
    setModalOpen(false);
  };

  const handleDelete = () => {
    if (deleting) { deleteEmployee(deleting.id); showToast("Funcionário excluído.", "error"); }
  };

  const f = (k: keyof FormData, v: any) => setForm(p=>({...p,[k]:v}));
  const sl = { active:t("employees.active"), inactive:t("employees.inactive"), "on-leave":t("employees.onLeave") };

  return (
    <AppLayout>
      <Header title={t("employees.title")} subtitle={t("employees.subtitle")} />
      <div className="flex-1 overflow-auto p-4 md:p-6 space-y-4">

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <i className="pi pi-search absolute left-3 top-1/2 -translate-y-1/2 text-sm pointer-events-none" style={{ color:"var(--text-secondary)" }}/>
            <input className="pms-input pl-9" placeholder={t("employees.search")} value={search}
              onChange={e=>{ setSearch(e.target.value); setPage(1); }}/>
          </div>
          <div className="flex gap-2 flex-wrap">
            <select className="pms-input" style={{ width:"auto",minWidth:120 }} value={filterStatus} onChange={e=>{ setFilterStatus(e.target.value as any); setPage(1); }}>
              <option value="all">Todos</option>
              <option value="active">{t("employees.active")}</option>
              <option value="inactive">{t("employees.inactive")}</option>
              <option value="on-leave">{t("employees.onLeave")}</option>
            </select>
            <select className="pms-input" style={{ width:"auto",minWidth:130 }} value={filterCompany} onChange={e=>{ setFilterCompany(e.target.value); setPage(1); }}>
              <option value="all">Todas empresas</option>
              {companies.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
            <button className="btn-primary flex-shrink-0" onClick={openAdd}>
              <i className="pi pi-plus"/><span className="hidden sm:inline">{t("employees.add")}</span>
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 text-xs" style={{ color:"var(--text-secondary)" }}>
          <span><i className="pi pi-list mr-1"/>{filtered.length} total</span>
          <span><i className="pi pi-check-circle mr-1 text-emerald-500"/>{filtered.filter(e=>e.status==="active").length} ativos</span>
          <span><i className="pi pi-clock mr-1 text-yellow-500"/>{filtered.filter(e=>e.status==="on-leave").length} licença</span>
        </div>

        {/* Table desktop */}
        <div className="hidden md:block table-wrap">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ background:"var(--bg-tertiary)", borderBottom:"1px solid var(--border-color)" }}>
                  {[t("employees.name"),t("employees.position"),t("employees.department"),t("employees.company"),t("employees.salary"),t("employees.status"),t("common.actions")].map(h=>(
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wide whitespace-nowrap" style={{ color:"var(--text-secondary)" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paginated.length === 0 ? (
                  <tr><td colSpan={7}><div className="empty-state"><i className="pi pi-users text-4xl" style={{ color:"var(--text-secondary)" }}/><p style={{ color:"var(--text-secondary)" }}>{t("employees.noData")}</p></div></td></tr>
                ) : paginated.map((e,idx)=>(
                  <tr key={e.id} className="table-row border-b" style={{ borderColor:"var(--border-color)" }}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${AVATAR_COLORS[idx%AVATAR_COLORS.length]} text-white text-xs font-bold flex items-center justify-center flex-shrink-0`}>
                          {initials(e.name)}
                        </div>
                        <div>
                          <p className="text-sm font-semibold" style={{ color:"var(--text-primary)" }}>{e.name}</p>
                          <p className="text-xs" style={{ color:"var(--text-secondary)" }}>{e.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm" style={{ color:"var(--text-primary)" }}>{e.position}</td>
                    <td className="px-4 py-3">
                      <span className="text-xs px-2 py-1 rounded-lg font-medium" style={{ background:"var(--accent-lighter)", color:"var(--accent-dark)" }}>{e.department||"—"}</span>
                    </td>
                    <td className="px-4 py-3 text-sm truncate max-w-[140px]" style={{ color:"var(--text-secondary)" }}>{e.companyName}</td>
                    <td className="px-4 py-3 text-sm font-semibold" style={{ color:"var(--text-primary)" }}>{fmtSalary(e.salary)}</td>
                    <td className="px-4 py-3"><StatusBadge status={e.status} labels={sl}/></td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        <button className="btn-icon btn-icon-blue" onClick={()=>openView(e)} title={t("common.view")}><i className="pi pi-eye text-sm"/></button>
                        <button className="btn-icon btn-icon-edit" onClick={()=>openEdit(e)} title={t("common.edit")}><i className="pi pi-pencil text-sm"/></button>
                        <button className="btn-icon btn-icon-red"  onClick={()=>openDelete(e)} title={t("common.delete")}><i className="pi pi-trash text-sm"/></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Mobile cards */}
        <div className="md:hidden space-y-3">
          {paginated.length === 0 ? (
            <div className="card"><div className="empty-state"><i className="pi pi-users text-4xl" style={{ color:"var(--text-secondary)" }}/><p style={{ color:"var(--text-secondary)" }}>{t("employees.noData")}</p></div></div>
          ) : paginated.map((e,idx)=>(
            <div key={e.id} className="card p-4">
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${AVATAR_COLORS[idx%AVATAR_COLORS.length]} text-white text-xs font-bold flex items-center justify-center flex-shrink-0`}>
                  {initials(e.name)}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-semibold text-sm truncate" style={{ color:"var(--text-primary)" }}>{e.name}</p>
                      <p className="text-xs" style={{ color:"var(--text-secondary)" }}>{e.position}</p>
                    </div>
                    <StatusBadge status={e.status} labels={sl}/>
                  </div>
                  <div className="grid grid-cols-2 gap-1 mt-2 text-xs" style={{ color:"var(--text-secondary)" }}>
                    <span><i className="pi pi-building mr-1"/>{e.companyName}</span>
                    <span><i className="pi pi-dollar mr-1"/>{fmtSalary(e.salary)}</span>
                    <span><i className="pi pi-sitemap mr-1"/>{e.department||"—"}</span>
                    <span><i className="pi pi-envelope mr-1 truncate"/></span>
                  </div>
                  <div className="flex gap-2 mt-3 pt-3 border-t" style={{ borderColor:"var(--border-color)" }}>
                    <button className="btn-secondary text-xs px-3 py-1.5" onClick={()=>openView(e)}><i className="pi pi-eye"/></button>
                    <button className="btn-secondary text-xs px-3 py-1.5" onClick={()=>openEdit(e)}><i className="pi pi-pencil"/></button>
                    <button className="btn-danger text-xs px-3 py-1.5" onClick={()=>openDelete(e)}><i className="pi pi-trash"/></button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between text-xs" style={{ color:"var(--text-secondary)" }}>
            <span>{((page-1)*PAGE_SIZE)+1}–{Math.min(page*PAGE_SIZE,filtered.length)} de {filtered.length}</span>
            <div className="flex gap-1">
              <button className="page-btn" onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1}><i className="pi pi-chevron-left text-xs"/></button>
              {Array.from({length:totalPages},(_,i)=>i+1).filter(p=>Math.abs(p-page)<=2).map(p=>(
                <button key={p} className={`page-btn ${p===page?"active":""}`} onClick={()=>setPage(p)}>{p}</button>
              ))}
              <button className="page-btn" onClick={()=>setPage(p=>Math.min(totalPages,p+1))} disabled={page===totalPages}><i className="pi pi-chevron-right text-xs"/></button>
            </div>
          </div>
        )}
      </div>

      {/* Add/Edit Modal */}
      <Modal isOpen={modalOpen} onClose={()=>setModalOpen(false)} title={editing ? t("employees.edit") : t("employees.add")} size="lg">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label={t("employees.name")} error={errors.name} required>
            <input className="pms-input" value={form.name} onChange={e=>f("name",e.target.value)}/>
          </Field>
          <Field label={t("employees.email")} error={errors.email} required>
            <input className="pms-input" type="email" value={form.email} onChange={e=>f("email",e.target.value)}/>
          </Field>
          <Field label={t("employees.phone")}>
            <input className="pms-input" value={form.phone} onChange={e=>f("phone",e.target.value)} placeholder="+55 11 99999-0000"/>
          </Field>
          <Field label={t("employees.position")} error={errors.position} required>
            <input className="pms-input" value={form.position} onChange={e=>f("position",e.target.value)} placeholder="Ex: Desenvolvedor Senior"/>
          </Field>
          <Field label={t("employees.department")}>
            <select className="pms-input" value={form.department} onChange={e=>f("department",e.target.value)}>
              <option value="">Selecionar...</option>
              {DEPTS.map(d=><option key={d} value={d}>{d}</option>)}
            </select>
          </Field>
          <Field label={t("employees.company")} error={errors.companyId} required>
            <select className="pms-input" value={form.companyId} onChange={e=>{ f("companyId",e.target.value); }}>
              <option value="">Selecionar...</option>
              {companies.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </Field>
          <Field label={`${t("employees.salary")} (R$)`}>
            <input className="pms-input" type="number" min={0} step={100} value={form.salary} onChange={e=>f("salary",Number(e.target.value))}/>
          </Field>
          <Field label={t("employees.hireDate")}>
            <input className="pms-input" type="date" value={form.hireDate} onChange={e=>f("hireDate",e.target.value)}/>
          </Field>
          <Field label={t("employees.status")} className="sm:col-span-2">
            <select className="pms-input" value={form.status} onChange={e=>f("status",e.target.value as any)}>
              <option value="active">{t("employees.active")}</option>
              <option value="inactive">{t("employees.inactive")}</option>
              <option value="on-leave">{t("employees.onLeave")}</option>
            </select>
          </Field>
        </div>
        <div className="flex justify-end gap-3 mt-5 pt-4 border-t" style={{ borderColor:"var(--border-color)" }}>
          <button className="btn-secondary" onClick={()=>setModalOpen(false)}>{t("common.cancel")}</button>
          <button className="btn-primary" onClick={handleSave}><i className="pi pi-check"/>{t("common.save")}</button>
        </div>
      </Modal>

      {/* View Modal */}
      {viewing && (
        <Modal isOpen={viewModal} onClose={()=>setViewModal(false)} title={viewing.name} size="lg">
          <div className="space-y-5">
            <div className="flex items-center gap-4 pb-4 border-b" style={{ borderColor:"var(--border-color)" }}>
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 text-white text-xl font-bold flex items-center justify-center flex-shrink-0">
                {initials(viewing.name)}
              </div>
              <div>
                <h3 className="text-lg font-bold" style={{ color:"var(--text-primary)" }}>{viewing.name}</h3>
                <p style={{ color:"var(--text-secondary)" }}>{viewing.position}</p>
                <StatusBadge status={viewing.status} labels={sl}/>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label:t("employees.email"),   value:viewing.email,   icon:"pi-envelope" },
                { label:t("employees.phone"),   value:viewing.phone,   icon:"pi-phone" },
                { label:t("employees.department"),value:viewing.department, icon:"pi-sitemap" },
                { label:t("employees.company"), value:viewing.companyName, icon:"pi-building" },
                { label:t("employees.salary"),  value:fmtSalary(viewing.salary), icon:"pi-dollar" },
                { label:t("employees.hireDate"),value:viewing.hireDate ? new Date(viewing.hireDate).toLocaleDateString("pt-BR"):"—", icon:"pi-calendar" },
              ].map(item=>(
                <div key={item.label}>
                  <p className="text-xs mb-1 flex items-center gap-1" style={{ color:"var(--text-secondary)" }}>
                    <i className={`pi ${item.icon} text-xs`}/>{item.label}
                  </p>
                  <p className="text-sm font-medium" style={{ color:"var(--text-primary)" }}>{item.value||"—"}</p>
                </div>
              ))}
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t" style={{ borderColor:"var(--border-color)" }}>
              <button className="btn-secondary" onClick={()=>{ setViewModal(false); openEdit(viewing); }}>
                <i className="pi pi-pencil"/>{t("common.edit")}
              </button>
              <button className="btn-secondary" onClick={()=>setViewModal(false)}>{t("common.close")}</button>
            </div>
          </div>
        </Modal>
      )}

      <ConfirmDialog isOpen={deleteModal} onClose={()=>setDeleteModal(false)} onConfirm={handleDelete}
        title={t("employees.delete")} message={`${t("employees.deleteConfirm")} "${deleting?.name}"?`}
        confirmLabel={t("common.delete")} cancelLabel={t("common.cancel")}/>
    </AppLayout>
  );
}
