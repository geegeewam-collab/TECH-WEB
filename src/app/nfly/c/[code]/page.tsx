import Link from "next/link";
import type { Metadata } from "next";
import { after } from "next/server";
import { headers } from "next/headers";
import { buildVCard } from "@/lib/nfly/profiles";
import { resolveDevice, logTap } from "@/lib/nfly/core";
import LeaveNumberForm from "@/components/nfly/LeaveNumberForm";
import styles from "./profile.module.css";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ code: string }>;
}): Promise<Metadata> {
  const { code } = await params;
  const profile = await resolveDevice(code);
  if (!profile) return { title: { absolute: "Card not found — NFLY" } };
  return {
    // Plain string here — the nfly layout's "%s — NFLY" template adds
    // the suffix, so this must not add it again.
    title: profile.name,
    description: `${profile.title} at ${profile.company}. Tap to save contact or connect.`,
  };
}

export default async function TapProfilePage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const profile = await resolveDevice(code);

  if (!profile) {
    return (
      <div className={styles.wrap}>
        <div className={styles.notFound}>
          <h1>Card not registered</h1>
          <p>
            Code <span className={styles.notFoundCode}>{code}</span> isn&apos;t
            linked to a profile yet.
          </p>
          <Link href="/" className={styles.backLink}>
            ← Back to NFLY
          </Link>
        </div>
      </div>
    );
  }

  const ua = (await headers()).get("user-agent") ?? "";
  after(() => logTap(code, ua));

  const vcard = buildVCard(profile);
  const vcardHref = `data:text/vcard;charset=utf-8,${encodeURIComponent(vcard)}`;

  return (
    <div className={styles.wrap}>
      <Link href="/" className={styles.backLink}>
        ← NFLY
      </Link>

      <div className={styles.avatar}>{profile.initials}</div>
      <h1 className={styles.name}>{profile.name}</h1>
      <p className={styles.role}>
        {profile.title} · {profile.company}
      </p>

      <div className={styles.actions}>
        <a
          href={vcardHref}
          download={`${profile.name.replace(/\s+/g, "-")}.vcf`}
          className={`${styles.actionBtn} ${styles.actionPrimary}`}
        >
          Save contact
        </a>
        <a href={`tel:+${profile.phone}`} className={styles.actionBtn}>
          Call
        </a>
        <a
          href={`https://wa.me/${profile.whatsapp}`}
          target="_blank"
          rel="noreferrer"
          className={styles.actionBtn}
        >
          WhatsApp
        </a>
        {profile.email && (
          <a href={`mailto:${profile.email}`} className={styles.actionBtn}>
            Email
          </a>
        )}
      </div>

      <hr className={styles.divider} />

      <p className={styles.formLabel}>Prefer a callback?</p>
      <LeaveNumberForm
        code={profile.code}
        repWhatsapp={profile.whatsapp}
        repName={profile.name}
      />

      <p className={styles.footer}>
        <span className="mono">{profile.code}</span> · Powered by{" "}
        <Link href="/">NFLY</Link>
      </p>
    </div>
  );
}
