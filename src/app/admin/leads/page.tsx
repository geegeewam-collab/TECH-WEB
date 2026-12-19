import { createClient } from "@/lib/supabase/server";
import styles from "@/components/admin/AdminUI.module.css";
import { updateLead } from "./actions";

export const metadata = { title: "Leads — Admin" };

export default async function AdminLeadsPage() {
  const supabase = await createClient();
  const { data: leads } = await supabase
    .from("leads")
    .select("id, name, email, phone, need, budget, message, status, notes, created_at")
    .order("created_at", { ascending: false })
    .limit(200);

  const newCount = (leads ?? []).filter((l) => l.status === "new").length;

  return (
    <div>
      <header className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Leads</h1>
        <p className={styles.pageSubtitle}>
          Everyone who used the contact form on geegee.co.ke. {newCount} new.
        </p>
      </header>

      {leads && leads.length > 0 ? (
        <div className={styles.cardList}>
          {leads.map((l) => (
            <form key={l.id} action={updateLead} className={styles.card}>
              <input type="hidden" name="id" value={l.id} />
              <div className={styles.sectionHeader}>
                <h2 className={styles.sectionTitle}>{l.name}</h2>
                <span className={styles.sectionHint}>
                  {new Date(l.created_at).toLocaleString("en-KE", {
                    timeZone: "Africa/Nairobi",
                    dateStyle: "medium",
                    timeStyle: "short",
                  })}
                </span>
              </div>
              <p className={styles.sectionHint}>
                <a className={styles.link} href={`mailto:${l.email}`}>{l.email}</a>
                {l.phone ? ` · ${l.phone}` : ""}
                {l.need ? ` · ${l.need}` : ""}
                {l.budget ? ` · ${l.budget}` : ""}
              </p>
              <p style={{ whiteSpace: "pre-wrap" }}>{l.message}</p>
              <div className={styles.fieldRow}>
                <label className={styles.field}>
                  <span className={styles.label}>Status</span>
                  <select name="status" defaultValue={l.status} className={styles.select}>
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="won">Won</option>
                    <option value="lost">Lost</option>
                  </select>
                </label>
                <label className={styles.field}>
                  <span className={styles.label}>Notes</span>
                  <input name="notes" defaultValue={l.notes ?? ""} className={styles.input} />
                </label>
              </div>
              <div className={styles.actionsRow}>
                <button type="submit" className={styles.btn}>Save</button>
              </div>
            </form>
          ))}
        </div>
      ) : (
        <div className={styles.card}>
          <p className={styles.emptyState}>
            No leads yet. They&apos;ll appear here the moment someone submits the contact form.
          </p>
        </div>
      )}
    </div>
  );
}
