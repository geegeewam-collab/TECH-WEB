import type { SiteSettings } from "./types";

export const site: SiteSettings = {
  name: "Geegee Co",
  wordmark: "geegee",
  tagline: "Built Here. Built Different.",
  nav: [
    { label: "Home", href: "/" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
  ],
  contact: {
    email: "griffins@geegee.co.ke",
    // TODO (Grifo): confirm the WhatsApp number — placeholder for now.
    whatsapp: "254700000000",
    location: "Nairobi, Kenya",
    responseTime: "We reply within 24 hours.",
    // TODO (Grifo): set real availability or leave empty to hide.
    availability: "Taking on 1–2 new projects this quarter.",
    socials: [
      // TODO (Grifo): add real handles; empty links are hidden.
      { label: "LinkedIn", href: "" },
      { label: "Instagram", href: "" },
      { label: "X", href: "" },
    ],
  },
};
