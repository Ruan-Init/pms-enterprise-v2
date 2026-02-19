interface Props {
  status: "active" | "inactive" | "on-leave";
  labels: { active: string; inactive: string; "on-leave": string };
}
const cfg = {
  active:    { cls: "badge-green",  icon: "pi-check-circle" },
  inactive:  { cls: "badge-red",    icon: "pi-times-circle" },
  "on-leave":{ cls: "badge-yellow", icon: "pi-clock" },
};
export default function StatusBadge({ status, labels }: Props) {
  const { cls, icon } = cfg[status];
  return (
    <span className={`badge ${cls}`}>
      <i className={`pi ${icon}`} style={{ fontSize: 11 }} />
      {labels[status]}
    </span>
  );
}
