import Link from "next/link";
import styles from "./Placeholder.module.css";

type Props = {
  eyebrow: string;
  title: string;
  note?: string;
};

/** Temporary on-brand stub for pages arriving in Phase 2. */
export default function Placeholder({ eyebrow, title, note }: Props) {
  return (
    <section className={styles.wrap}>
      <div className={`container ${styles.inner}`}>
        <p className="eyebrow">{eyebrow}</p>
        <h1 className={styles.title}>{title}</h1>
        {note && <p className={styles.note}>{note}</p>}
        <Link href="/" className={styles.back}>
          <span aria-hidden="true">←</span> Back home
        </Link>
      </div>
    </section>
  );
}
