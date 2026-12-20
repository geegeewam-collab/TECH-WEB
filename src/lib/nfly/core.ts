import { cache } from "react";
import { createPublicClient } from "@/lib/supabase/server";
import { getProfileByCode, type NflyProfile } from "./profiles";

/**
 * NFLY Core — Routing Engine entry point.
 *
 * Resolves a tapped code to what it should show. Reads from the Device
 * Registry via the `nfly_resolve` function (see supabase/nfly-core.sql).
 * Falls back to the static profiles only when the database can't be
 * reached/isn't set up yet, or for the public DEMO card — so the site
 * keeps working before the SQL has been run, and a suspended card in
 * the registry is never resurrected by the static list.
 */
export const resolveDevice = cache(async (code: string): Promise<NflyProfile | null> => {
  const normalized = code.trim().toUpperCase();

  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase.rpc("nfly_resolve", {
      p_code: normalized,
    });

    if (!error) {
      if (data) return toProfile(data as Record<string, string>);
      return normalized === "DEMO" ? getProfileByCode(normalized) : null;
    }
  } catch {
    // Supabase env missing or unreachable — fall through to static.
  }

  return getProfileByCode(normalized);
});

/** Interaction Engine: record a tap. Never throws — logging must not break a tap. */
export async function logTap(code: string, userAgent: string) {
  try {
    const supabase = createPublicClient();
    await supabase.rpc("nfly_log_tap", {
      p_code: code.trim().toUpperCase(),
      p_ua: userAgent,
    });
  } catch {
    // ignore
  }
}

/** Smart Sales service: store a lead left on a card. */
export async function submitLead(code: string, name: string, phone: string) {
  try {
    const supabase = createPublicClient();
    const { data, error } = await supabase.rpc("nfly_submit_lead", {
      p_code: code.trim().toUpperCase(),
      p_name: name,
      p_phone: phone,
    });
    return !error && data === true;
  } catch {
    return false;
  }
}

function toProfile(d: Record<string, string>): NflyProfile {
  const digits = (s: string) => (s ?? "").replace(/\D/g, "");
  const name = d.name ?? "";
  return {
    code: d.code,
    name,
    title: d.title ?? "",
    company: d.company ?? "",
    phone: digits(d.phone),
    whatsapp: digits(d.whatsapp) || digits(d.phone),
    email: d.email || undefined,
    initials:
      name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0]?.toUpperCase())
        .join("") || "N",
  };
}
