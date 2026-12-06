import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { updateOwnProfile } from "./actions";
import styles from "@/components/portal/PortalUI.module.css";

export const metadata = { title: "Account — Geegee Co" };

export default async function PortalAccountPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  const { saved } = await searchParams;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/portal/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, company_name, phone")
    .eq("id", user.id)
    .maybeSingle();

  return (
    <div>
      <header className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Account</h1>
        <p className={styles.pageSubtitle}>{user.email}</p>
      </header>

      <div className={styles.card}>
        {saved && (
          <p className={styles.pageSubtitle} style={{ marginBottom: "1rem" }}>
            Saved.
          </p>
        )}
        <form action={updateOwnProfile}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="fullName">
              Full name
            </label>
            <input
              className={styles.input}
              id="fullName"
              name="fullName"
              defaultValue={profile?.full_name ?? ""}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="companyName">
              Company
            </label>
            <input
              className={styles.input}
              id="companyName"
              name="companyName"
              defaultValue={profile?.company_name ?? ""}
            />
          </div>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="phone">
              Phone
            </label>
            <input
              className={styles.input}
              id="phone"
              name="phone"
              defaultValue={profile?.phone ?? ""}
            />
          </div>
          <button className={styles.btn} type="submit">
            Save
          </button>
        </form>
      </div>
    </div>
  );
}
