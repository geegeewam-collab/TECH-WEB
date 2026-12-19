import type { SiteSettings } from "./types";

export const site: SiteSettings = {
  name: "GeeGee Co.",
  wordmark: "geegee",
  tagline: "Built Here. Built Different.",
  nav: [
    { label: "Home", href: "/" },
    { label: "Products", href: "/work#products" },
    { label: "Selected work", href: "/work#client-work" },
    { label: "Company", href: "/about" },
  ],
  contact: {
    email: "griffins@geegee.co.ke",
    // Confirm the production WhatsApp number before publishing.
    whatsapp: "254700000000",
    location: "Nairobi, Kenya",
    responseTime: "We reply within 24 hours.",
    availability: "",
    socials: [
      { label: "LinkedIn", href: "" },
      { label: "Instagram", href: "" },
      { label: "X", href: "" },
    ],
  },
};
