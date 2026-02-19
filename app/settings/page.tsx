"use client";
import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import Header from "@/components/Header";
import { useI18n } from "@/lib/i18n";
import { useTheme, ACCENT_COLORS, AccentColor } from "@/lib/theme";
import { useToast } from "@/lib/toast";

type Language = "pt" | "en" | "el";

const LANGS: { value: Language; flag: string; label: string; native: string }[] = [
  { value:"pt", flag:"🇧🇷", label:"Português", native:"Português (Brasil)" },
  { value:"en", flag:"🇺🇸", label:"English",  native:"English (US)" },
  { value:"el", flag:"🇬🇷", label:"Ελληνικά", native:"Ελληνικά (Greek)" },
];

export default function SettingsPage() {
  const { t, language, setLanguage } = useI18n();
  const { mode, accent, toggleMode, setAccent } = useTheme();
  const { showToast } = useToast();

  const [notifications, setNotifications] = useState({ email:true, push:false, weekly:true, sms:false });
  const [passwords, setPasswords] = useState({ current:"", next:"", confirm:"" });
  const [pwError, setPwError] = useState("");

  const toggleNotif = (k: keyof typeof notifications) =>
    setNotifications(p => ({ ...p, [k]: !p[k] }));

  const handleSaveNotif = () => showToast("Notificações atualizadas!");

  const handleSavePw = () => {
    if (!passwords.current) { setPwError("Digite a senha atual"); return; }
    if (passwords.next.length < 6) { setPwError("A nova senha deve ter ao menos 6 caracteres"); return; }
    if (passwords.next !== passwords.confirm) { setPwError("As senhas não coincidem"); return; }
    setPwError("");
    setPasswords({ current:"", next:"", confirm:"" });
    showToast("Senha alterada com sucesso!");
  };

  return (
    <AppLayout>
      <Header title={t("settings.title")} subtitle={t("settings.subtitle")} />
      <div className="flex-1 overflow-auto p-4 md:p-6">
        <div className="max-w-2xl space-y-4">

          {/* ─── APARÊNCIA ─── */}
          <Section title={t("settings.appearance")} icon="pi-palette">
            {/* Dark mode */}
            <SettingRow
              label={mode === "dark" ? t("common.darkMode") : t("common.lightMode")}
              desc={mode === "dark" ? "Interface com fundo escuro, ideal para ambientes com pouca luz" : "Interface com fundo claro, padrão do sistema"}
            >
              <Toggle checked={mode === "dark"} onChange={toggleMode} />
            </SettingRow>

            {/* Color picker */}
            <div className="pt-4 border-t" style={{ borderColor:"var(--border-color)" }}>
              <div className="mb-3">
                <p className="text-sm font-medium" style={{ color:"var(--text-primary)" }}>Cor de destaque</p>
                <p className="text-xs mt-0.5" style={{ color:"var(--text-secondary)" }}>A cor primária aplicada em botões, links e elementos de interface</p>
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
                {(Object.entries(ACCENT_COLORS) as [AccentColor, typeof ACCENT_COLORS[AccentColor]][]).map(([key, cfg]) => (
                  <button
                    key={key}
                    onClick={() => { setAccent(key); showToast(`Cor "${cfg.label}" aplicada!`); }}
                    className="flex flex-col items-center gap-1.5 group"
                    title={cfg.label}
                  >
                    <div
                      className={`color-swatch ${accent === key ? "selected" : ""}`}
                      style={{ background: cfg.hex }}
                    />
                    <span className="text-xs" style={{ color: accent === key ? "var(--text-primary)" : "var(--text-secondary)", fontWeight: accent === key ? 600 : 400 }}>
                      {cfg.label}
                    </span>
                  </button>
                ))}
              </div>

              {/* Live preview */}
              <div className="mt-4 p-4 rounded-xl border" style={{ borderColor:"var(--border-color)", background:"var(--bg-tertiary)" }}>
                <p className="text-xs font-semibold mb-3" style={{ color:"var(--text-secondary)" }}>PRÉVIA</p>
                <div className="flex items-center gap-3 flex-wrap">
                  <button className="btn-primary text-xs py-1.5 px-4">Botão Primário</button>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background:"var(--accent-gradient)" }}>
                      <i className="pi pi-star text-white text-sm"/>
                    </div>
                    <span className="text-sm font-medium" style={{ color:"var(--accent)" }}>Link de destaque</span>
                  </div>
                  <span className="badge" style={{ background:"var(--accent-lighter)", color:"var(--accent-dark)", border:`1px solid var(--accent-light)` }}>
                    <i className="pi pi-check" style={{ fontSize:11 }} /> Badge ativo
                  </span>
                </div>
              </div>
            </div>
          </Section>

          {/* ─── IDIOMA ─── */}
          <Section title={t("settings.language")} icon="pi-globe">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              {LANGS.map(opt => (
                <button
                  key={opt.value}
                  onClick={() => { setLanguage(opt.value); showToast(`Idioma alterado para ${opt.label}!`); }}
                  className="flex items-center gap-3 p-3 rounded-xl border-2 transition-all text-left"
                  style={{
                    borderColor: language === opt.value ? "var(--accent)" : "var(--border-color)",
                    background: language === opt.value ? "var(--accent-lighter)" : "var(--bg-tertiary)",
                  }}
                >
                  <span className="text-2xl flex-shrink-0">{opt.flag}</span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold" style={{ color:"var(--text-primary)" }}>{opt.label}</p>
                    <p className="text-xs" style={{ color:"var(--text-secondary)" }}>{opt.native}</p>
                  </div>
                  {language === opt.value && <i className="pi pi-check-circle ml-auto flex-shrink-0" style={{ color:"var(--accent)" }}/>}
                </button>
              ))}
            </div>
          </Section>

          {/* ─── NOTIFICAÇÕES ─── */}
          <Section title={t("settings.notifications")} icon="pi-bell">
            {([
              { key:"email", label:"Notificações por E-mail", desc:"Receba alertas e atualizações por e-mail" },
              { key:"push",  label:"Notificações Push",       desc:"Alertas em tempo real no navegador" },
              { key:"weekly",label:"Relatório Semanal",       desc:"Resumo semanal de atividades enviado toda segunda" },
              { key:"sms",   label:"SMS",                     desc:"Alertas críticos por mensagem de texto" },
            ] as const).map((item, i, arr) => (
              <SettingRow key={item.key} label={item.label} desc={item.desc}
                className={i < arr.length - 1 ? "border-b" : ""}>
                <Toggle checked={notifications[item.key as keyof typeof notifications]} onChange={()=>toggleNotif(item.key as any)} />
              </SettingRow>
            ))}
            <div className="pt-4 flex justify-end">
              <button className="btn-primary" onClick={handleSaveNotif}>
                <i className="pi pi-save"/>Salvar Notificações
              </button>
            </div>
          </Section>

          {/* ─── SEGURANÇA ─── */}
          <Section title={t("settings.security")} icon="pi-shield">
            <div className="space-y-4 pt-1">
              {[
                { key:"current", label:"Senha atual",         placeholder:"••••••••", type:"password" },
                { key:"next",    label:"Nova senha",          placeholder:"Mínimo 6 caracteres", type:"password" },
                { key:"confirm", label:"Confirmar nova senha",placeholder:"••••••••", type:"password" },
              ].map(field=>(
                <div key={field.key}>
                  <label className="block text-xs font-semibold mb-1.5" style={{ color:"var(--text-secondary)" }}>{field.label}</label>
                  <input
                    type={field.type}
                    className="pms-input"
                    placeholder={field.placeholder}
                    value={passwords[field.key as keyof typeof passwords]}
                    onChange={e=>setPasswords(p=>({...p,[field.key]:e.target.value}))}
                  />
                </div>
              ))}
              {pwError && (
                <div className="flex items-center gap-2 text-sm text-red-500">
                  <i className="pi pi-exclamation-circle text-xs"/>
                  {pwError}
                </div>
              )}
              <div className="pt-2 flex justify-end">
                <button className="btn-primary" onClick={handleSavePw}>
                  <i className="pi pi-lock"/>Alterar Senha
                </button>
              </div>
            </div>
          </Section>

          {/* ─── SISTEMA ─── */}
          <Section title="Informações do Sistema" icon="pi-info-circle">
            <div className="grid grid-cols-2 gap-4 pt-1">
              {[
                { label:"Versão", value:"1.0.0" },
                { label:"Framework", value:"Next.js 14" },
                { label:"UI Library", value:"Tailwind + PrimeIcons" },
                { label:"Gráficos", value:"Recharts 2.x" },
              ].map(item=>(
                <div key={item.label}>
                  <p className="text-xs" style={{ color:"var(--text-secondary)" }}>{item.label}</p>
                  <p className="text-sm font-semibold mt-0.5" style={{ color:"var(--text-primary)" }}>{item.value}</p>
                </div>
              ))}
            </div>
          </Section>

        </div>
      </div>
    </AppLayout>
  );
}

function Section({ title, icon, children }: { title: string; icon: string; children: React.ReactNode }) {
  return (
    <div className="card p-4 md:p-5">
      <div className="flex items-center gap-2.5 mb-4">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background:"var(--accent-lighter)" }}>
          <i className={`pi ${icon} text-sm`} style={{ color:"var(--accent)" }}/>
        </div>
        <h3 className="font-semibold text-sm" style={{ color:"var(--text-primary)" }}>{title}</h3>
      </div>
      {children}
    </div>
  );
}

function SettingRow({ label, desc, children, className="" }: { label: string; desc: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex items-center justify-between gap-4 py-3 ${className}`} style={{ borderColor:"var(--border-color)" }}>
      <div className="min-w-0">
        <p className="text-sm font-medium" style={{ color:"var(--text-primary)" }}>{label}</p>
        <p className="text-xs mt-0.5" style={{ color:"var(--text-secondary)" }}>{desc}</p>
      </div>
      <div className="flex-shrink-0">{children}</div>
    </div>
  );
}

function Toggle({ checked, onChange }: { checked: boolean; onChange: () => void }) {
  return (
    <label className="toggle cursor-pointer">
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span className="toggle-slider" />
    </label>
  );
}
