import { createClient } from "@/lib/supabase/server";
import { ksh, quote } from "@/lib/nfly/pricing";
import styles from "@/components/admin/AdminUI.module.css";
import { updateApplication } from "./actions";

export const metadata = { title: "Card applications — Admin" };

const STATUS = [
  ["new", "New"],
  ["called", "Called"],
  ["checked", "Company checked"],
  ["deposit_paid", "Deposit paid"],
  ["live", "Cards live"],
  ["closed", "Closed"],
];

type Row = {
  id: string;
  company: string;
  person: string;
  phone: string;
  email: string;
  sells: string;
  cards: number;
  status: string;
  notes: string;
  created_at: string;
};

export default async function ApplicationsPage() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("nfly_applications")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(200);
  const rows = (data ?? []) as Row[];

  return (
    <div>
      <header className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Card applications</h1>
        <p className={styles.pageSubtitle}>
          From the Smart Sales page. Call first, check that the company is
          real, then send the deposit bill.
        </p>
      </header>
      {error && (
        <p className={styles.emptyState}>
          Applications could not be loaded. Run supabase/nfly_applications.sql
          in Supabase, then reload.
        </p>
      )}
      {!error && !rows.length && (
        <p className={styles.emptyState}>No applications yet.</p>
      )}
      <div className={styles.cardList}>
        {rows.map((r) => {
          const q = quote(r.cards);
          const digits = r.phone.replace(/\D/g, "").replace(/^0/, "254");
          return (
            <div key={r.id} className={styles.card}>
              <h2 className={styles.sectionTitle}>{r.company}</h2>
              <p>
                {r.person}, <a className={styles.link} href={`tel:+${digits}`}>{r.phone}</a>,{" "}
                <a className={styles.link} href={`mailto:${r.email}`}>{r.email}</a>,{" "}
                <a className={styles.link} href={`https://wa.me/${digits}`}>WhatsApp</a>
              </p>
              {r.sells && <p>Sells: {r.sells}</p>}
              <p>
                <strong>
                  {q.pack.name}, {q.cards} cards.
                </strong>{" "}
                Deposit {ksh(q.deposit)}, then {ksh(q.balance)} before the cards
                go live. {q.pack.freeMonths} free{" "}
                {q.pack.freeMonths === 1 ? "month" : "months"}, then{" "}
                {ksh(q.quarterly)} every 3 months.
              </p>
              <p className={styles.sectionHint}>
                {new Date(r.created_at).toLocaleString("en-GB", {
                  timeZone: "Africa/Nairobi",
                  dateStyle: "medium",
                  timeStyle: "short",
                })}
              </p>
              <form action={updateApplication}>
                <input type="hidden" name="id" value={r.id} />
                <div className={styles.fieldRow}>
                  <label className={styles.field}>
                    <span className={styles.label}>Status</span>
                    <select
                      name="status"
                      defaultValue={r.status}
                      className={styles.select}
                    >
                      {STATUS.map(([v, t]) => (
                        <option key={v} value={v}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className={styles.field}>
                    <span className={styles.label}>Notes</span>
                    <textarea
                      name="notes"
                      defaultValue={r.notes}
                      maxLength={2000}
                      className={styles.textarea}
                    />
                  </label>
                </div>
                <button className={styles.btn}>Save</button>
              </form>
            </div>
          );
        })}
      </div>
    </div>
  );
}
