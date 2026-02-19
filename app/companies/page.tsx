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
import { Company } from "@/lib/data";

type FormData = Omit<Company, "id" | "createdAt">;

const EMPTY: FormData = { name:"", industry:"", employeeCount:0, status:"active", founded:"", website:"", email:"", phone:"", address:"", description:"" };
const INDUSTRIES = ["Tecnologia","Construção Civil","Saúde","Financeiro","Agronegócio","Educação","Varejo","Manufatura","Serviços","Transporte","Energia","Telecomunicações"];
const PAGE_SIZE = 8;

export default function CompaniesPage() {
  const { t } = useI18n();
  const { companies, addCompany, updateCompany, deleteCompany } = useStore();
  const { showToast } = useToast();

  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<"all"|"active"|"inactive">("all");
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [viewModal, setViewModal] = useState(false);
  const [deleteModal, setDeleteModal] = useState(false);
  const [editing, setEditing] = useState<Company | null>(null);
  const [viewing, setViewing] = useState<Company | null>(null);
  const [deleting, setDeleting] = useState<Company | null>(null);
  const [form, setForm] = useState<FormData>(EMPTY);
  const [errors, setErrors] = useState<Record<string,string>>({});

  const filtered = useMemo(() => companies.filter(c => {
    const s = search.toLowerCase();
    const match = !s || c.name.toLowerCase().includes(s) || c.industry.toLowerCase().includes(s) || c.email.toLowerCase().includes(s);
    return match && (filterStatus === "all" || c.status === filterStatus);
  }), [companies, search, filterStatus]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);

  const openAdd = () => { setEditing(null); setForm(EMPTY); setErrors({}); setModalOpen(true); };
  const openEdit = (c: Company) => { setEditing(c); const {id,createdAt,...r}=c; setForm(r); setErrors({}); setModalOpen(true); };
  const openView = (c: Company) => { setViewing(c); setViewModal(true); };
  const openDelete = (c: Company) => { setDeleting(c); setDeleteModal(true); };

  const validate = () => {
    const e: Record<string,string> = {};
    if (!form.name.trim()) e.name = t("common.required");
    if (!form.industry) e.industry = t("common.required");
    if (!form.email.trim()) e.email = t("common.required");
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = t("common.invalidEmail");
    return e;
  };

  const handleSave = () => {
    const e = validate();
    if (Object.keys(e).length) { setErrors(e); return; }
    if (editing) {
      updateCompany(editing.id, form);
      showToast("Empresa atualizada com sucesso!");
    } else {
      addCompany(form);
      showToast("Empresa criada com sucesso!");
    }
    setModalOpen(false);
  };

  const handleDelete = () => {
    if (deleting) { deleteCompany(deleting.id); showToast("Empresa excluída.", "error"); }
  };

  const f = (k: keyof FormData, v: any) => setForm(p => ({ ...p, [k]: v }));
  const sl = { active: t("companies.active"), inactive: t("companies.inactive"), "on-leave": t("companies.inactive") };

  return (
    <AppLayout>
      <Header title={t("companies.title")} subtitle={t("companies.subtitle")} />
      <div className="flex-1 overflow-auto p-4 md:p-6 space-y-4">

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <i className="pi pi-search absolute left-3 top-1/2 -translate-y-1/2 text-sm pointer-events-none" style={{ color: "var(--text-secondary)" }} />
            <input className="pms-input pl-9" placeholder={t("companies.search")} value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }} />
          </div>
          <div className="flex gap-2 flex-shrink-0">
            <select className="pms-input" style={{ width:"auto", minWidth:120 }} value={filterStatus}
              onChange={e => { setFilterStatus(e.target.value as any); setPage(1); }}>
              <option value="all">Todos</option>
              <option value="active">{t("companies.active")}</option>
              <option value="inactive">{t("companies.inactive")}</option>
            </select>
            <button className="btn-primary" onClick={openAdd}>
              <i className="pi pi-plus" /><span className="hidden sm:inline">{t("companies.add")}</span>
            </button>
          </div>
        </div>

        {/* Stats bar */}
        <div className="flex items-center gap-4 text-xs" style={{ color: "var(--text-secondary)" }}>
          <span><i className="pi pi-list mr-1" />{filtered.length} {t("common.total")}</span>
          <span><i className="pi pi-check-circle mr-1 text-emerald-500" />{filtered.filter(c=>c.status==="active").length} ativas</span>
          <span><i className="pi pi-times-circle mr-1 text-red-500" />{filtered.filter(c=>c.status==="inactive").length} inativas</span>
        </div>

        {/* Table (desktop) / Cards (mobile) */}
        <div className="hidden md:block table-wrap">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr style={{ background:"var(--bg-tertiary)", borderBottom:"1px solid var(--border-color)" }}>
                  {[t("companies.name"),t("companies.industry"),t("companies.employees"),t("companies.status"),t("companies.founded"),t("common.actions")].map(h=>(
                    <th key={h} className="text-left px-4 py-3 text-xs font-semibold uppercase tracking-wide whitespace-nowrap" style={{ color:"var(--text-secondary)" }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {paginated.length === 0 ? (
                  <tr><td colSpan={6}><div className="empty-state"><i className="pi pi-building text-4xl" style={{ color:"var(--text-secondary)" }} /><p style={{ color:"var(--text-secondary)" }}>{t("companies.noData")}</p></div></td></tr>
                ) : paginated.map(c => (
                  <tr key={c.id} className="table-row border-b" style={{ borderColor:"var(--border-color)" }}>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl text-white text-sm font-bold flex items-center justify-center flex-shrink-0"
                          style={{ background:"var(--accent-gradient)" }}>{c.name[0]}</div>
                        <div>
                          <p className="text-sm font-semibold" style={{ color:"var(--text-primary)" }}>{c.name}</p>
                          <p className="text-xs" style={{ color:"var(--text-secondary)" }}>{c.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm" style={{ color:"var(--text-secondary)" }}>{c.industry}</td>
                    <td className="px-4 py-3 text-sm font-semibold" style={{ color:"var(--text-primary)" }}>{c.employeeCount}</td>
                    <td className="px-4 py-3"><StatusBadge status={c.status} labels={sl} /></td>
                    <td className="px-4 py-3 text-sm" style={{ color:"var(--text-secondary)" }}>
                      {c.founded ? new Date(c.founded).toLocaleDateString("pt-BR") : "—"}
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex gap-1">
                        <button className="btn-icon btn-icon-blue" onClick={()=>openView(c)} title={t("common.view")}><i className="pi pi-eye text-sm"/></button>
                        <button className="btn-icon btn-icon-edit" onClick={()=>openEdit(c)} title={t("common.edit")}><i className="pi pi-pencil text-sm"/></button>
                        <button className="btn-icon btn-icon-red"  onClick={()=>openDelete(c)} title={t("common.delete")}><i className="pi pi-trash text-sm"/></button>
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
            <div className="card"><div className="empty-state"><i className="pi pi-building text-4xl" style={{ color:"var(--text-secondary)" }} /><p style={{ color:"var(--text-secondary)" }}>{t("companies.noData")}</p></div></div>
          ) : paginated.map(c => (
            <div key={c.id} className="card p-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-xl text-white font-bold flex items-center justify-center flex-shrink-0"
                  style={{ background:"var(--accent-gradient)" }}>{c.name[0]}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-semibold text-sm truncate" style={{ color:"var(--text-primary)" }}>{c.name}</p>
                      <p className="text-xs" style={{ color:"var(--text-secondary)" }}>{c.industry}</p>
                    </div>
                    <StatusBadge status={c.status} labels={sl} />
                  </div>
                  <div className="flex items-center gap-3 mt-2 text-xs" style={{ color:"var(--text-secondary)" }}>
                    <span><i className="pi pi-users mr-1" />{c.employeeCount}</span>
                    <span className="truncate">{c.email}</span>
                  </div>
                  <div className="flex gap-2 mt-3 pt-3 border-t" style={{ borderColor:"var(--border-color)" }}>
                    <button className="btn-secondary text-xs px-3 py-1.5" onClick={()=>openView(c)}><i className="pi pi-eye" /></button>
                    <button className="btn-secondary text-xs px-3 py-1.5" onClick={()=>openEdit(c)}><i className="pi pi-pencil" /></button>
                    <button className="btn-danger text-xs px-3 py-1.5" onClick={()=>openDelete(c)}><i className="pi pi-trash" /></button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between text-xs" style={{ color:"var(--text-secondary)" }}>
            <span>{((page-1)*PAGE_SIZE)+1}–{Math.min(page*PAGE_SIZE, filtered.length)} de {filtered.length}</span>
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
      <Modal isOpen={modalOpen} onClose={()=>setModalOpen(false)} title={editing ? t("companies.edit") : t("companies.add")} size="lg">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Field label={t("companies.name")} error={errors.name} required>
            <input className="pms-input" value={form.name} onChange={e=>f("name",e.target.value)} />
          </Field>
          <Field label={t("companies.industry")} error={errors.industry} required>
            <select className="pms-input" value={form.industry} onChange={e=>f("industry",e.target.value)}>
              <option value="">Selecionar...</option>
              {INDUSTRIES.map(i=><option key={i} value={i}>{i}</option>)}
            </select>
          </Field>
          <Field label={t("companies.email")} error={errors.email} required>
            <input className="pms-input" type="email" value={form.email} onChange={e=>f("email",e.target.value)} />
          </Field>
          <Field label={t("companies.phone")}>
            <input className="pms-input" value={form.phone} onChange={e=>f("phone",e.target.value)} placeholder="+55 11 99999-0000"/>
          </Field>
          <Field label={t("companies.website")}>
            <input className="pms-input" value={form.website} onChange={e=>f("website",e.target.value)} placeholder="https://..."/>
          </Field>
          <Field label={t("companies.founded")}>
            <input className="pms-input" type="date" value={form.founded} onChange={e=>f("founded",e.target.value)} />
          </Field>
          <Field label={t("companies.status")}>
            <select className="pms-input" value={form.status} onChange={e=>f("status",e.target.value as any)}>
              <option value="active">{t("companies.active")}</option>
              <option value="inactive">{t("companies.inactive")}</option>
            </select>
          </Field>
          <Field label={t("companies.employees")}>
            <input className="pms-input" type="number" min={0} value={form.employeeCount} onChange={e=>f("employeeCount",Number(e.target.value))} />
          </Field>
          <Field label={t("companies.address")} className="sm:col-span-2">
            <input className="pms-input" value={form.address} onChange={e=>f("address",e.target.value)} placeholder="Rua, Número, Cidade, Estado"/>
          </Field>
          <Field label={t("companies.description")} className="sm:col-span-2">
            <textarea className="pms-input" rows={3} value={form.description} onChange={e=>f("description",e.target.value)} />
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
              <div className="w-14 h-14 rounded-2xl text-white text-2xl font-bold flex items-center justify-center flex-shrink-0"
                style={{ background:"var(--accent-gradient)" }}>{viewing.name[0]}</div>
              <div>
                <h3 className="text-lg font-bold" style={{ color:"var(--text-primary)" }}>{viewing.name}</h3>
                <p style={{ color:"var(--text-secondary)" }}>{viewing.industry}</p>
                <StatusBadge status={viewing.status} labels={sl} />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label:t("companies.email"),   value:viewing.email,   icon:"pi-envelope" },
                { label:t("companies.phone"),   value:viewing.phone,   icon:"pi-phone" },
                { label:t("companies.website"), value:viewing.website, icon:"pi-globe" },
                { label:t("companies.founded"), value:viewing.founded ? new Date(viewing.founded).toLocaleDateString("pt-BR") : "—", icon:"pi-calendar" },
                { label:t("companies.employees"),value:viewing.employeeCount.toString(), icon:"pi-users" },
                { label:t("common.createdAt"),  value:viewing.createdAt, icon:"pi-clock" },
              ].map(item=>(
                <div key={item.label}>
                  <p className="text-xs mb-1 flex items-center gap-1" style={{ color:"var(--text-secondary)" }}>
                    <i className={`pi ${item.icon} text-xs`}/>{item.label}
                  </p>
                  <p className="text-sm font-medium break-all" style={{ color:"var(--text-primary)" }}>{item.value || "—"}</p>
                </div>
              ))}
            </div>
            {viewing.address && (
              <div><p className="text-xs mb-1" style={{ color:"var(--text-secondary)" }}>{t("companies.address")}</p>
              <p className="text-sm" style={{ color:"var(--text-primary)" }}>{viewing.address}</p></div>
            )}
            {viewing.description && (
              <div><p className="text-xs mb-1" style={{ color:"var(--text-secondary)" }}>{t("companies.description")}</p>
              <p className="text-sm" style={{ color:"var(--text-primary)" }}>{viewing.description}</p></div>
            )}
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
        title={t("companies.delete")} message={`${t("companies.deleteConfirm")} "${deleting?.name}"?`}
        confirmLabel={t("common.delete")} cancelLabel={t("common.cancel")} />
    </AppLayout>
  );
}
