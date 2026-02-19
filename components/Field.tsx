interface Props {
  label: string; error?: string; required?: boolean;
  children: React.ReactNode; className?: string;
}
export default function Field({ label, error, required, children, className }: Props) {
  return (
    <div className={className}>
      <label className="block text-xs font-semibold mb-1.5" style={{ color: "var(--text-secondary)" }}>
        {label}{required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {children}
      {error && <p className="text-red-500 text-xs mt-1 flex items-center gap-1"><i className="pi pi-exclamation-circle text-xs" />{error}</p>}
    </div>
  );
}
