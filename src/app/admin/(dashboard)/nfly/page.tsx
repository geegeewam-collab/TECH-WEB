import { createClient } from "@/lib/supabase/server";
import styles from "@/components/admin/AdminUI.module.css";
import { registerCard, setDeviceStatus, setLeadStatus } from "./actions";

export const metadata = { title: "NFLY — Admin" };

const ERRORS: Record<string, string> = {
  invalid: "Card code must be 3–40 letters, numbers or dashes, and a name is required.",
  code: "That card code is already registered.",
  person: "Couldn't save the person. Has nfly-core.sql been run in Supabase?",
};

export default async function AdminNflyPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string; error?: string }>;
}) {
  const { saved, error } = await searchParams;
  const supabase = await createClient();

  const { data: devices, error: devicesError } = await supabase
    .from("nfly_devices")
    .select("id, code, kind, service, status, created_at, nfly_people(name, title, company)")
    .order("created_at", { ascending: false });

  const setupNeeded = !!devicesError;

  const { data: taps } = await supabase
    .from("nfly_interactions")
    .select("device_id")
    .order("created_at", { ascending: false })
    .limit(10000);

  const { data: leads } = await supabase
    .from("nfly_leads")
    .select("id, name, phone, status, created_at, nfly_people(name), nfly_devices(code)")
    .order("created_at", { ascending: false })
    .limit(100);

  const tapsByDevice = new Map<string, number>();
  for (const t of taps ?? []) {
    if (t.device_id) tapsByDevice.set(t.device_id, (tapsByDevice.get(t.device_id) ?? 0) + 1);
  }
  const leadsByCode = new Map<string, number>();
  for (const l of leads ?? []) {
    const code = (l.nfly_devices as unknown as { code: string } | null)?.code;
    if (code) leadsByCode.set(code, (leadsByCode.get(code) ?? 0) + 1);
  }

  const person = (d: { nfly_people: unknown }) =>
    d.nfly_people as { name: string; title: string; company: string } | null;

  return (
    <div>
      <header className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>NFLY Core</h1>
        <p className={styles.pageSubtitle}>
          Registered cards, taps and leads for nfly.geegee.co.ke.
        </p>
      </header>

      {setupNeeded ? (
        <div className={styles.card}>
          <p className={styles.emptyState}>
            NFLY Core tables aren&apos;t set up yet. Run supabase/nfly-core.sql in
            the Supabase SQL Editor, then refresh.
          </p>
        </div>
      ) : (
        <>
          <div className={styles.statStrip}>
            <div className={styles.statItem}>
              <span className={styles.statValue}>{devices?.length ?? 0}</span>
              <span className={styles.statLabel}>Cards</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statValue}>{taps?.length ?? 0}</span>
              <span className={styles.statLabel}>Taps</span>
            </div>
            <div className={styles.statItem}>
              <span className={styles.statValue}>{leads?.length ?? 0}</span>
              <span className={styles.statLabel}>Leads</span>
            </div>
          </div>

          {saved && <p className={styles.sectionHint}>Card registered.</p>}
          {error && <p className={styles.sectionHint}>{ERRORS[error] ?? "Something went wrong."}</p>}

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Register a card</h2>
            <form action={registerCard} className={styles.card}>
              <div className={styles.fieldRow}>
                <label className={styles.field}>
                  <span className={styles.label}>Card code</span>
                  <input className={styles.input} name="code" placeholder="NFLY-0002" required />
                </label>
                <label className={styles.field}>
                  <span className={styles.label}>Name</span>
                  <input className={styles.input} name="name" required />
                </label>
                <label className={styles.field}>
                  <span className={styles.label}>Title</span>
                  <input className={styles.input} name="title" placeholder="Relationship Officer" />
                </label>
              </div>
              <div className={styles.fieldRow}>
                <label className={styles.field}>
                  <span className={styles.label}>Company</span>
                  <input className={styles.input} name="org" />
                </label>
                <label className={styles.field}>
                  <span className={styles.label}>Phone (254…)</span>
                  <input className={styles.input} name="phone" placeholder="2547…" />
                </label>
                <label className={styles.field}>
                  <span className={styles.label}>WhatsApp (if different)</span>
                  <input className={styles.input} name="whatsapp" />
                </label>
                <label className={styles.field}>
                  <span className={styles.label}>Email</span>
                  <input className={styles.input} name="email" type="email" />
                </label>
              </div>
              <button className={styles.btn} type="submit">
                Register card
              </button>
              <p className={styles.sectionHint}>
                Program the chip with https://nfly.geegee.co.ke/c/&lt;card code&gt;
              </p>
            </form>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Cards</h2>
            <div className={styles.card}>
              {devices && devices.length > 0 ? (
                <div className={styles.tableWrap}>
                  <table className={styles.table}>
                    <thead>
                      <tr>
                        <th>Code</th>
                        <th>Assigned to</th>
                        <th>Taps</th>
                        <th>Leads</th>
                        <th>Status</th>
                        <th></th>
                      </tr>
                    </thead>
                    <tbody>
                      {devices.map((d) => {
                        const p = person(d);
                        return (
                          <tr key={d.id}>
                            <td><code>{d.code}</code></td>
                            <td>
                              <strong>{p?.name ?? "—"}</strong>
                              {p?.company ? <><br /><span className={styles.sectionHint}>{p.title ? `${p.title} · ` : ""}{p.company}</span></> : null}
                            </td>
                            <td>{tapsByDevice.get(d.id) ?? 0}</td>
                            <td>{leadsByCode.get(d.code) ?? 0}</td>
                            <td>{d.status}</td>
                            <td>
                              <form action={setDeviceStatus}>
                                <input type="hidden" name="id" value={d.id} />
                                <input type="hidden" name="status" value={d.status === "active" ? "suspended" : "active"} />
                                <button className={`${styles.btn} ${styles.btnGhost} ${styles.btnSmall}`} type="submit">
                                  {d.status === "active" ? "Suspend" : "Activate"}
                                </button>
                              </form>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className={styles.emptyState}>No cards registered yet.</p>
              )}
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Leads from taps</h2>
            <div className={styles.card}>
              {leads && leads.length > 0 ? (
                <div className={styles.tableWrap}>
                  <table className={styles.table}>
                    <thead>
                      <tr><th>Lead</th><th>Phone</th><th>Rep</th><th>When</th><th>Status</th></tr>
                    </thead>
                    <tbody>
                      {leads.map((l) => (
                        <tr key={l.id}>
                          <td><strong>{l.name}</strong></td>
                          <td>{l.phone}</td>
                          <td>{(l.nfly_people as unknown as { name: string } | null)?.name ?? "—"}</td>
                          <td>{new Date(l.created_at).toLocaleString("en-KE", { timeZone: "Africa/Nairobi" })}</td>
                          <td>
                            <form action={setLeadStatus}>
                              <input type="hidden" name="id" value={l.id} />
                              <select className={styles.select} name="status" defaultValue={l.status}>
                                {["new", "contacted", "won", "lost"].map((s) => (
                                  <option key={s} value={s}>{s}</option>
                                ))}
                              </select>
                              <button className={`${styles.btn} ${styles.btnGhost} ${styles.btnSmall}`} type="submit">Save</button>
                            </form>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <p className={styles.emptyState}>No leads yet — they appear when someone leaves their number on a card.</p>
              )}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
