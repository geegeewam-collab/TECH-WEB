import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import StatusBadge from "@/components/portal/StatusBadge";
import styles from "@/components/portal/PortalUI.module.css";

export const metadata = { title: "Your projects — Geegee Co" };

export default async function PortalHomePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/portal/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name")
    .eq("id", user.id)
    .maybeSingle();

  const { data: projects } = await supabase
    .from("client_projects")
    .select("*")
    .eq("client_id", user.id)
    .order("created_at", { ascending: false });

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

  const firstName = profile?.full_name?.split(" ")[0];

  return (
    <div>
      <header className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>
          {firstName ? `Welcome back, ${firstName}` : "Your projects"}
        </h1>
        <p className={styles.pageSubtitle}>
          Everything Geegee Co is building for you, in one place.
        </p>
      </header>

      {projects && projects.length > 0 ? (
        <div className={styles.grid}>
          {projects.map((p) => (
            <div className={styles.card} key={p.id}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  gap: "0.75rem",
                }}
              >
                <h2 className={styles.projectName}>{p.name}</h2>
                <StatusBadge status={p.status} />
              </div>
              {p.description && (
                <p className={styles.projectDescription}>{p.description}</p>
              )}

              {(deliverablesByProject.get(p.id) ?? []).length > 0 && (
                <div className={styles.deliverableList}>
                  {(deliverablesByProject.get(p.id) ?? []).map((d) => (
                    <a
                      key={d.id}
                      className={styles.deliverableLink}
                      href={d.file_url}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      ↓ {d.file_name}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.card}>
          <p className={styles.emptyState}>
            Nothing here yet — once we kick off a project together, it'll show
            up on this page.
          </p>
        </div>
      )}
    </div>
  );
}
