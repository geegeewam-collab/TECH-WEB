import styles from "./PortalUI.module.css";

const LABELS: Record<string, string> = {
  in_progress: "In progress",
  review: "In review",
  complete: "Complete",
  pending: "Pending",
  paid: "Paid",
  overdue: "Overdue",
};

export default function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    complete: styles.badgeGood,
    paid: styles.badgeGood,
    in_progress: styles.badge,
    review: styles.badgeWarn,
    pending: styles.badgeWarn,
    overdue: styles.badgeBad,
  };
  return (
    <span className={`${styles.badge} ${map[status] ?? ""}`}>
      {LABELS[status] ?? status}
    </span>
  );
}
