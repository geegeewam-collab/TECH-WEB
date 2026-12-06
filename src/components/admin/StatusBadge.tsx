import styles from "./AdminUI.module.css";

export default function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    live: styles.badgeGood,
    complete: styles.badgeGood,
    paid: styles.badgeGood,
    in_progress: styles.badge,
    "in-development": styles.badge,
    pending: styles.badgeWarn,
    review: styles.badgeWarn,
    "coming-soon": styles.badgeMuted,
    overdue: styles.badgeBad,
  };
  return (
    <span className={`${styles.badge} ${map[status] ?? ""}`}>
      {status.replace("_", " ").replace("-", " ")}
    </span>
  );
}
