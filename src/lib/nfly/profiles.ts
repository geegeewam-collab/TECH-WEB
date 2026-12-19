// NFLY Smart Sales — profile directory.
//
// This is the static stand-in for what NFLY Core's Device Registry +
// Identity will do later: look up a tapped device's code, find who/what
// it's assigned to, and hand back the data a profile page needs.
//
// Today: a hardcoded list, so real cards can be programmed with
// nfly.geegee.co.ke/c/<code> right now and the tap experience actually
// works. Later: this function reads from Supabase (devices + profiles
// tables), keyed by the same `code`. Nothing about the page changes —
// only where getProfileByCode() looks.

export interface NflyProfile {
  code: string; // matches the URL written to the card, e.g. "NFLY-0001"
  name: string;
  title: string;
  company: string;
  phone: string; // intl format, digits only, e.g. "254712345678"
  whatsapp: string; // intl format, digits only
  email?: string;
  initials: string;
}

const PROFILES: NflyProfile[] = [
  {
    code: "NFLY-0001",
    name: "Griffins Joseph",
    title: "Founder",
    company: "Geegee Co",
    phone: "254700000000",
    whatsapp: "254700000000",
    email: "griffins@geegee.co.ke",
    initials: "GJ",
  },
  {
    code: "DEMO",
    name: "Sample Sales Rep",
    title: "Relationship Officer",
    company: "NFLY Smart Sales (demo card)",
    phone: "254700000000",
    whatsapp: "254700000000",
    email: "griffins@geegee.co.ke",
    initials: "SR",
  },
];

export function getProfileByCode(code: string): NflyProfile | null {
  const normalized = code.trim().toUpperCase();
  return (
    PROFILES.find((p) => p.code.toUpperCase() === normalized) ?? null
  );
}

export function buildVCard(profile: NflyProfile): string {
  const lines = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `N:${profile.name};;;`,
    `FN:${profile.name}`,
    `ORG:${profile.company}`,
    `TITLE:${profile.title}`,
    `TEL;TYPE=CELL:+${profile.phone}`,
    profile.email ? `EMAIL:${profile.email}` : "",
    "END:VCARD",
  ].filter(Boolean);
  return lines.join("\n");
}
