import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import {
  updateClientProfile,
  createClientProject,
  updateClientProject,
  deleteClientProject,
  addDeliverable,
  deleteDeliverable,
} from "../actions";
import StatusBadge from "@/components/admin/StatusBadge";
import styles from "@/components/admin/AdminUI.module.css";

export const metadata = { title: "Client — Admin" };

export default async function AdminClientDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const [{ data: client }, { data: projects }, { data: invoices }] =
    await Promise.all([
      supabase.from("profiles").select("*").eq("id", id).maybeSingle(),
      supabase
        .from("client_projects")
        .select("*")
        .eq("client_id", id)
        .order("created_at", { ascending: false }),
      supabase
        .from("invoices")
        .select("*")
        .eq("client_id", id)
        .order("created_at", { ascending: false }),
    ]);

  if (!client) notFound();

  const projectIds = (projects ?? []).map((p) => p.id);
  const { data: deliverables } =
    projectIds.length > 0
      ? await supabase
          .from("deliverables")
          .select("*")
          .in("project_id", projectIds)
          .order("uploaded_at", { ascending: false })
      : { data: [] };

  const deliverablesByProject = new Map<string, typeof deliverables>();
  for (const d of deliverables ?? []) {
    const list = deliverablesByProject.get(d.project_id) ?? [];
    list.push(d);
    deliverablesByProject.set(d.project_id, list);
  }

  return (
    <div>
      <header className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>
          {client.company_name || client.full_name || "Client"}
        </h1>
        <p className={styles.pageSubtitle}>
          Client since {new Date(client.created_at).toLocaleDateString()}
        </p>
      </header>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Profile</h2>
        </div>
        <div className={styles.card}>
          <form action={updateClientProfile}>
            <input type="hidden" name="id" value={client.id} />
            <div className={styles.fieldRow}>
              <div className={styles.field}>
                <label className={styles.label}>Full name</label>
                <input
                  className={styles.input}
                  name="fullName"
                  defaultValue={client.full_name ?? ""}
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Company</label>
                <input
                  className={styles.input}
                  name="companyName"
                  defaultValue={client.company_name ?? ""}
                />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Phone</label>
                <input
                  className={styles.input}
                  name="phone"
                  defaultValue={client.phone ?? ""}
                />
              </div>
            </div>
            <button className={styles.btn} type="submit">
              Save
            </button>
          </form>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Projects</h2>
        </div>
        <div className={styles.cardList}>
          {(projects ?? []).map((p) => (
            <div className={styles.card} key={p.id}>
              <form action={updateClientProject}>
                <input type="hidden" name="id" value={p.id} />
                <input type="hidden" name="clientId" value={client.id} />
                <div className={styles.field}>
                  <label className={styles.label}>Name</label>
                  <input
                    className={styles.input}
                    name="name"
                    required
                    defaultValue={p.name}
                  />
                </div>
                <div className={styles.field}>
                  <label className={styles.label}>Description</label>
                  <textarea
                    className={styles.textarea}
                    name="description"
                    defaultValue={p.description ?? ""}
                  />
                </div>
                <div className={styles.fieldRow}>
                  <div className={styles.field}>
                    <label className={styles.label}>Status</label>
                    <select
                      className={styles.select}
                      name="status"
                      defaultValue={p.status}
                    >
                      <option value="in_progress">In progress</option>
                      <option value="review">Review</option>
                      <option value="complete">Complete</option>
                    </select>
                  </div>
                </div>
                <div className={styles.actionsRow}>
                  <button className={styles.btn} type="submit">
                    Save project
                  </button>
                  <StatusBadge status={p.status} />
                </div>
              </form>

              <hr className={styles.divider} />
              <h3 className={styles.sectionHint} style={{ marginBottom: "0.5rem" }}>
                Deliverables
              </h3>
              {(deliverablesByProject.get(p.id) ?? []).map((d) => (
                <div
                  key={d.id}
                  className={styles.actionsRow}
                  style={{ justifyContent: "space-between", marginBottom: "0.4rem" }}
                >
                  <a className={styles.link} href={d.file_url} target="_blank">
                    {d.file_name}
                  </a>
                  <form action={deleteDeliverable}>
                    <input type="hidden" name="id" value={d.id} />
                    <input type="hidden" name="clientId" value={client.id} />
                    <button
                      className={`${styles.btn} ${styles.btnDanger} ${styles.btnSmall}`}
                    >
                      Remove
                    </button>
                  </form>
                </div>
              ))}
              <form action={addDeliverable} style={{ marginTop: "0.5rem" }}>
                <input type="hidden" name="projectId" value={p.id} />
                <input type="hidden" name="clientId" value={client.id} />
                <div className={styles.fieldRow}>
                  <input
                    className={styles.input}
                    name="fileName"
                    placeholder="File name"
                    required
                  />
                  <input
                    className={styles.input}
                    name="fileUrl"
                    placeholder="File URL"
                    required
                  />
                </div>
                <button
                  className={`${styles.btn} ${styles.btnGhost} ${styles.btnSmall}`}
                  style={{ marginTop: "0.5rem" }}
                  type="submit"
                >
                  Add deliverable
                </button>
              </form>

              <form action={deleteClientProject} style={{ marginTop: "0.75rem" }}>
                <input type="hidden" name="id" value={p.id} />
                <input type="hidden" name="clientId" value={client.id} />
                <button className={`${styles.btn} ${styles.btnDanger} ${styles.btnSmall}`}>
                  Delete project
                </button>
              </form>
            </div>
          ))}

          <div className={styles.card}>
            <form action={createClientProject}>
              <input type="hidden" name="clientId" value={client.id} />
              <div className={styles.field}>
                <label className={styles.label}>New project name</label>
                <input className={styles.input} name="name" required />
              </div>
              <div className={styles.field}>
                <label className={styles.label}>Description</label>
                <textarea className={styles.textarea} name="description" />
              </div>
              <button className={styles.btn} type="submit">
                Add project
              </button>
            </form>
          </div>
        </div>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Invoices</h2>
        </div>
        <div className={styles.card}>
          {invoices && invoices.length > 0 ? (
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead>
                  <tr>
                    <th>Amount</th>
                    <th>Status</th>
                    <th>Due</th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((inv) => (
                    <tr key={inv.id}>
                      <td>
                        {inv.currency} {Number(inv.amount).toLocaleString()}
                      </td>
                      <td>
                        <StatusBadge status={inv.status} />
                      </td>
                      <td>
                        {inv.due_date
                          ? new Date(inv.due_date).toLocaleDateString()
                          : "—"}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className={styles.emptyState}>No invoices for this client yet.</p>
          )}
          <a className={styles.link} href={`/admin/invoices?client=${client.id}`}>
            Create an invoice for this client →
          </a>
        </div>
      </section>
    </div>
  );
}
